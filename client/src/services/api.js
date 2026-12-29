import axios from "axios";
const baseURL = "/api";

const getBusinesses = async (query) => {
  const res = await axios.get(
    `${baseURL}/business-types?q=${encodeURIComponent(query)}`,
  );
  return res.data;
};

export default { getBusinesses };
