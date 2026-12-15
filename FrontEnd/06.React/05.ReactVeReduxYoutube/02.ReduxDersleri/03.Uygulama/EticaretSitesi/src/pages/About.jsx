import { Link, Outlet } from 'react-router-dom';

export default function About() {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Hakkımızda</h1>

      <div className="d-flex justify-content-center gap-3 mb-4">
        <Link to="employeeabout" className="btn btn-outline-primary">
          Çalışanlar Hakkında
        </Link>
        <Link to="companyabout" className="btn btn-outline-primary">
          Şirket Hakkında
        </Link>
      </div>

      <Outlet />
    </div>
  );
}