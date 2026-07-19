import { Link } from "react-router-dom";

function PageNotFound() {

  return (

    <div
      style={{
        textAlign:"center",
        marginTop:"100px"
      }}
    >

      <h1>404</h1>

      <h2>Page Not Found</h2>

      <br/>

      <Link to="/">

        Go Back

      </Link>

    </div>

  );

}

export default PageNotFound;