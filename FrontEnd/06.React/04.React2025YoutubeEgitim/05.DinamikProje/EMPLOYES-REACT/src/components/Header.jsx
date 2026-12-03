import { Button } from 'reactstrap';

function Header(props) {

  return (
    <div
      fluid
      className="d-flex justify-content-between align-items-center py-3 px-4"
      style={{ backgroundColor: '#f8f9fa', borderBottom: '1px solid #dee2e6' }}
    >
      <h2 className="mb-0"> 👥 {props.title.split(" ")[0]} <b>{props.title.split(" ")[1]} </b> </h2>
      <div>
        <Button className='mx-2' color="danger" onClick={props.onDeleteSelected}>
          - Delete
        </Button>
        <Button color="success" onClick={props.onOpenAddModal}>
          + Yeni Çalışan Ekle
        </Button>
      </div>
    </div>
  );
}

export default Header;