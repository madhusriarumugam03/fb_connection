import axios from "axios";

const axiosCrud = axios.create({
  baseURL: "http://localhost:2002",
});

export { axiosCrud };
