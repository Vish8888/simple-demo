import React, { useState, useEffect, Fragment } from "react";
import Table from "react-bootstrap/Table";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import axios from "axios";
import { ToastContainer,toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const API_URL = "https://localhost:7041/api/Employee";

const CRUD = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [isActive, setIsActive] = useState(0);

  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editIsActive, setEditIsActive] = useState(0);

  const handleActiveChange = (e) => {
      if (e.target.checked) {
            setIsActive(1);
      }
      else {
            setIsActive(0);
      }
  }

    const handleEditActiveChange = (e) => {
      if (e.target.checked) {
            setEditIsActive(1);
      }
      else {
            setEditIsActive(0);
      }
  }

  useEffect(() => {
    getData();
  }, []);

  // ---------- GET ALL ----------
  const getData = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ---------- CREATE ----------
  const handleSubmit = async () => {
    const payload = {
      name,
      age,              // string
      isActive          // 0 / 1
    };

    await axios.post(API_URL, payload);
    getData();
    toast.success("Employee added successfully!");

    setName("");
    setAge("");
    setIsActive(0);
  };

  // ---------- EDIT ----------
  const handleEdit = async (id) => {
    const res = await axios.get(`${API_URL}/${id}`);
    const emp = res.data;

    setEditId(emp.id);
    setEditName(emp.name);
    setEditAge(emp.age);
    setEditIsActive(emp.isActive);

    setShow(true);
  };

  // ---------- UPDATE ----------
  const handleUpdate = async () => {
    const payload = {
      id: editId,
      name: editName,
      age: editAge,
      isActive: editIsActive
    };

    await axios.put(`${API_URL}/${editId}`, payload);
    getData();
    toast.success("Employee modify successfully!");
    setShow(false);
  };

  // ---------- DELETE ----------
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`${API_URL}/${id}`);
      toast.success("Employee deleted successfully!");
      getData();
    }
  };

  return (
    <Fragment
    ><ToastContainer />
      <Container className="mb-3">
        <Row>
          <Col>
            <input
              className="form-control"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Col>
          <Col>
            <input
              className="form-control"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </Col>
          <Col>
            <input type="checkbox"
              checked={isActive === 1 ? true : false}
              onChange={(e) => handleActiveChange(e)} value={isActive}
            />
            <label className="ms-2">Is Active</label>
          </Col>
          <Col>
            <Button onClick={handleSubmit}>Submit</Button>
          </Col>
        </Row>
      </Container>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>IsActive</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="5" className="text-center">Loading...</td>
            </tr>
          ) : data.length > 0 ? (
            data.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.isActive === 1 ? "Yes" : "No"}</td>
                <td>
                  <Button size="sm" className="me-2" onClick={() => handleEdit(item.id)}>
                    Edit
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(item.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">No data found</td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* -------- EDIT MODAL -------- */}
      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Employee</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            className="form-control mb-2"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <input
            className="form-control mb-2"
            value={editAge}
            onChange={(e) => setEditAge(e.target.value)}
          />
          <input
            type="checkbox"
            checked={editIsActive === 1}
            onChange={(e) => handleEditActiveChange(e.target.checked ? 1 : 0)}
          />{" "}
          Is Active
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>
          <Button onClick={handleUpdate}>Save</Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default CRUD;
