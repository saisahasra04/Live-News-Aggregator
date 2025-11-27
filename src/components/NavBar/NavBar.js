import React, { useEffect, useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import moment from "moment";
import {
  Button,
  Form,
  FormControl,
  Nav,
  Navbar,
  NavDropdown,
} from "react-bootstrap";
import "../NavBar/NavBar.css";
import { Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  setQuery,
  setSource,
  fetchArticles,
  setDate,
  setCategory,
} from "../../store/slices/articlesSlice";
import { sources, categories, capitaLize } from "../../config/config";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

// ✅ Import your custom logo
import logo from "../../images/favicon.png";

function NavBar() {
  const dispatch = useDispatch();
  const location = useLocation();
  const currentPath = location.pathname;
  const isPagePersonalized = /\/personalized/.test(currentPath);

  const [searchInputValue, setSearchInputValue] = useState("");
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [selected, setSelected] = useState(sources[0]);
  const [startDate, setStartDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const isSearchButtonDisabled = searchInputValue.trim() === "";

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setQuery(searchInputValue));
    dispatch(fetchArticles({ query: searchInputValue, source: selected.key, date: startDate }));
    setSearchInputValue("");
  };

  const handleSelectSource = (eventKey) => {
    const selectedSource = sources.find((source) => source.key === eventKey);
    setSelected(selectedSource);
    dispatch(setSource(selectedSource));
  };

  const handleSelectCategory = (eventKey) => {
    const selectedCategory = categories.find((category) => category === eventKey);
    setSelectedCategory(selectedCategory);
    dispatch(setCategory(selectedCategory));
  };

  const handleDateChange = (date) => {
    const formattedDate = moment(date).format("YYYY-MM-DD");
    setStartDate(formattedDate);
    dispatch(setDate(formattedDate));
  };

  useEffect(() => {
    dispatch(setSource(selected));
    dispatch(setDate(startDate));
    dispatch(setCategory(selectedCategory));
    dispatch(
      fetchArticles({
        query: searchInputValue,
        source: selected.key,
        category: selectedCategory,
        date: startDate,
      })
    );
    dispatch(setQuery(''));
    // eslint-disable-next-line
  }, [dispatch, selected, selectedCategory]);

  return (
    <Navbar
      className="navbar"
      variant="dark"
      expand="lg"
      fixed="top"
      expanded={!isCollapsed}
    >
      {/* ✅ Custom Logo + Title */}
      <Navbar.Brand className="nav-brand d-flex align-items-center" href="/">
        <img
          src={logo}
          alt="Logo"
          style={{
            width: "42px",
            height: "42px",
            objectFit: "cover",
            borderRadius: "8px",
            marginRight: "10px"
          }}
        />
        <span style={{ fontSize: "22px", fontWeight: "700" }}>Live News</span>
      </Navbar.Brand>

      {isCollapsed && (
        <Navbar.Toggle
          className="border-0"
          aria-controls="basic-navbar-nav"
          onClick={() => setIsCollapsed(!isCollapsed)}
        />
      )}

      {!isCollapsed && (
        <IoCloseOutline
          size={40}
          className="close-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
        />
      )}

      {isPagePersonalized ? (
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/personalized" className="active">Personalized News</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      ) : (
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="active">Home</Nav.Link>
            <Nav.Link as={Link} to="/personalized">Personalized</Nav.Link>

            <NavDropdown
              id="dropdown-category"
              title={capitaLize(selectedCategory)}
              onSelect={handleSelectCategory}
            >
              {categories.map((element, index) => (
                <NavDropdown.Item key={index} eventKey={element}>
                  {capitaLize(element)}
                </NavDropdown.Item>
              ))}
            </NavDropdown>

            <NavDropdown
              id="dropdown-source"
              title={selected.name}
              onSelect={handleSelectSource}
            >
              {sources.map((element, index) => (
                <NavDropdown.Item key={index} eventKey={element.key}>
                  {element.name}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
          </Nav>

          <div className="date-picker">
            <DatePicker selected={startDate} onChange={handleDateChange} />
          </div>

          <Form className="search-form" onSubmit={handleSubmit}>
            <FormControl
              type="text"
              value={searchInputValue}
              onChange={(e) => setSearchInputValue(e.target.value)}
              placeholder="Explore news..."
              className="form-input color-white form-control-lg mt-lg-2 mt-md-2 mt-sm-2 mt-xl-0"
            />
            <Button
              onClick={handleSubmit}
              className="search-btn mt-lg-2 ml-2 mt-md-2 mt-sm-2 mt-xl-0"
              disabled={isSearchButtonDisabled}
            >
              Search
            </Button>
          </Form>
        </Navbar.Collapse>
      )}
    </Navbar>
  );
}

export default NavBar;
docker 