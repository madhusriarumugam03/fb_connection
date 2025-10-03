import React, { useEffect, useState } from "react";
import { axiosCrud } from "../../authAxios/auth/auth";
import Table from "react-bootstrap/Table";
import { MdEdit } from "react-icons/md";
import { FaTrash } from "react-icons/fa";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Row from "react-bootstrap/Row";
import Modal from "react-bootstrap/Modal";

const UserDetails = () => {
  const [details, setDetails] = useState([]);
  const [postState, setPostState] = useState({
    name: "",
    email: "",
    address: "",
    img: "",
  });
  const [UpdatepostState, setUpdatePostState] = useState({
    name: "",
    email: "",
    address: "",
  });
  const [userDataId, setuserDataId] = useState({
    editId: null,
  });

  const [refresh, setRefresh] = useState(true);
  function GetData() {
    axiosCrud
      .get("/getData")
      .then((res) => {
        setDetails(res.data.data);
      })
      .catch((err) => {
        if (err) {
          console.log(err);
        }
      });
  }

  useEffect(() => {
    GetData();
  }, [refresh]);

  let formData = new FormData();

  // edit
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = (userData) => {
    setShow(true);
    setUpdatePostState({
      ...UpdatepostState,
      name: userData.name,
      email: userData.email,
      address: userData.address,
    });
    setuserDataId({ ...userDataId, editId: userData._id });
  };

  function HandleUpdateChange(e, type) {
    if (type === "name") {
      setUpdatePostState({ ...UpdatepostState, name: e.target.value });
    } else if (type === "email") {
      setUpdatePostState({ ...UpdatepostState, email: e.target.value });
    } else if (type === "address") {
      setUpdatePostState({ ...UpdatepostState, address: e.target.value });
    }
  }

  function handleUpdateSubmit(e, type) {
    e.preventDefault();
    e.stopPropagation();
    setShow(false);
    console.log(UpdatepostState);

    axiosCrud
      .put(`/putData/${userDataId.editId}`, UpdatepostState)
      .then((res) => {
        console.log(res.data);
        setRefresh(!refresh);
      })
      .catch((err) => {
        console.log(err);
      });
    setuserDataId({ ...userDataId, editId: null });
  }

  function HandleChange(e, type) {
    if (type === "name") {
      setPostState({ ...postState, name: e.target.value });
    } else if (type === "email") {
      setPostState({ ...postState, email: e.target.value });
    } else if (type === "address") {
      setPostState({ ...postState, address: e.target.value });
    }
  }

  function HandleDelete(id) {
    console.log(id);

    axiosCrud
      .delete(`/deleteData/${id}`)
      .then((res) => {
        console.log(res);
        setRefresh(!refresh);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  const [validated, setValidated] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    event.stopPropagation();

    setValidated(true);
    console.log("postState value", postState);

    if (
      postState.name === "" ||
      postState.email === "" ||
      postState.address === ""
    ) {
      alert("Please fill all the fields");
    } else {
      formData.append("name", postState.name);
      formData.append("email", postState.email);
      formData.append("img", postState.img);
      formData.append("address", postState.address);
      axiosCrud
        .post("/create", formData)
        .then((res) => {
          console.log("Data stored successfully");
          setRefresh(!refresh);
        })
        .catch((err) => {
          console.log("Error in storing data");
        });
    }
  };

  return (
    <>
      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Form.Group as={Col} md="4" controlId="validationCustom01">
            <Form.Label>Name</Form.Label>
            <Form.Control
              required
              type="text"
              placeholder="Name"
              onChange={(e) => {
                HandleChange(e, "name");
              }}
            />
            <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
          </Form.Group>
          <Form.Group as={Col} md="4" controlId="validationCustomUsername">
            <Form.Label>Email</Form.Label>
            <InputGroup hasValidation>
              <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
              <Form.Control
                type="text"
                placeholder="Email"
                aria-describedby="inputGroupPrepend"
                required
                onChange={(e) => {
                  HandleChange(e, "email");
                }}
              />
              <Form.Control.Feedback type="invalid">
                Please choose a username.
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>
          <Form.Group as={Col} md="4" controlId="validationCustom02">
            <Form.Label>Address</Form.Label>
            <Form.Control
              required
              type="text"
              placeholder="Address"
              onChange={(e) => {
                HandleChange(e, "address");
              }}
            />
            <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
          </Form.Group>
          <input
            type="file"
            onChange={(e) => {
              console.log(e.target.files[0]);
              setPostState({ ...postState, img: e.target.files[0] });
            }}
          />
        </Row>

        <Form.Group className="mb-3">
          <Form.Check
            required
            label="Agree to terms and conditions"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Form.Group>
        <Button type="submit">Submit form</Button>
      </Form>

      <br />
      <br />
      <br />
      <br />

      <h1>User Details</h1>
      <Table style={{ width: "600px" }} striped bordered hover>
        <thead style={{ textAlign: "center" }}>
          <tr>
            <th>S.no</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Images</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody style={{ textAlign: "center" }}>
          {details &&
            details?.map((item, index) => {
              let { name, email, address, img } = item;
              console.log(img);
              
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{name}</td>
                  <td>{email}</td>
                  <td>{address}</td>
                  <td><img src={`http://localhost:2002/img/${img}`} alt="..." style={{width: "50px", height:"50px"}}/></td>
                  <td>
                    <button
                      className="edit-button"
                      style={{ border: "none" }}
                      onClick={() => {
                        handleShow(item);
                      }}
                    >
                      <MdEdit />
                    </button>
                    <button
                      className="delete-button"
                      style={{ border: "none" }}
                      onClick={() => {
                        HandleDelete(item._id);
                      }}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </Table>

      <div>
        <Modal
          show={show}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Modal title</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form
              noValidate
              validated={validated}
              onSubmit={handleUpdateSubmit}
            >
              <Row className="mb-3">
                <Form.Group as={Col} md="4" controlId="validationCustom01">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    placeholder="Name"
                    value={UpdatepostState.name}
                    onChange={(e) => {
                      HandleUpdateChange(e, "name");
                    }}
                  />
                  <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                </Form.Group>
                <Form.Group
                  as={Col}
                  md="4"
                  controlId="validationCustomUsername"
                >
                  <Form.Label>Email</Form.Label>
                  <InputGroup hasValidation>
                    <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
                    <Form.Control
                      type="text"
                      placeholder="Email"
                      aria-describedby="inputGroupPrepend"
                      value={UpdatepostState.email}
                      required
                      onChange={(e) => {
                        HandleUpdateChange(e, "email");
                      }}
                    />
                    <Form.Control.Feedback type="invalid">
                      Please choose a username.
                    </Form.Control.Feedback>
                  </InputGroup>
                </Form.Group>
                <Form.Group as={Col} md="4" controlId="validationCustom02">
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    required
                    type="text"
                    placeholder="Address"
                    value={UpdatepostState.address}
                    onChange={(e) => {
                      HandleUpdateChange(e, "address");
                    }}
                  />
                  <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                </Form.Group>
              </Row>

              <Button type="submit">Submit form</Button>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
};

export default UserDetails;
