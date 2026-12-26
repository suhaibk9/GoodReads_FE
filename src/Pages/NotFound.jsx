import { Link } from "react-router-dom";

import { Message } from "@/Components/Status/Status";
import Layout from "@/Layouts/Layout";

const NotFound = () => (
  <Layout>
    <Message
      title="Page not found"
      action={
        <Link to="/" className="btn btn-primary">
          Go to home
        </Link>
      }
    >
      There is nothing at this address.
    </Message>
  </Layout>
);

export default NotFound;
