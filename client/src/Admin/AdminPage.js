import { Link } from "react-router-dom";
import { Button } from "reactstrap";

export const AdminPage = () => {

  return (
    <div className="container">
      <br /><br />

      <h3 className="login-title">
        Welcome back
      </h3>

      <p className="text-center text-muted">
        Vinyl & Vibes Admin Dashboard
      </p>

      <br />

      <div className="row g-3">

        <div className="col-md-6">
          <div className="card p-4 shadow-sm text-center">
            <h4 className="login-title">Manage Products</h4>
            <p>Add, delete and update vinyl products.</p>
            <Link to="/orderInfo">
              <Button className="login">Manage Orders</Button>
            </Link>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-4 shadow-sm text-center">
            <h4 className="login-title">Store Categories</h4>
            <p>Vinyl Collection and Vinyl SoundTrack.</p>
            <Link to="/manage">
              <Button className="login">Manage Products</Button>
            </Link>
          </div>
        </div>

      </div>

      <br />
    </div>
  );
}

export default AdminPage;