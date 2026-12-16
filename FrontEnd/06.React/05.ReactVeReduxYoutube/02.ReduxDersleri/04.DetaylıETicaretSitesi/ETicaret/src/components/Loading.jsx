import { useState } from 'react';
import { Modal, Spinner } from 'reactstrap';
import { useSelector } from 'react-redux';

function Loading() {

    const { loading } = useSelector((store) => store.product)

    // const [open, setOpen] = useState(loading);

    // const handleClose = () => {
    //     setOpen(false);
    // };

    // const handleOpen = () => {
    //     setOpen(true);
    // };

    return (
        <>
            <Modal
                isOpen={loading}
                backdrop={true}
                centered
                fade={false}
                contentClassName="bg-transparent border-0 shadow-none"
                style={{ zIndex: 1050 }}
            >
                <div className="d-flex align-items-center justify-content-center p-5">
                    <Spinner color="light" style={{ width: '3rem', height: '3rem' }} />
                </div>
            </Modal>


        </>
    );
}

export default Loading;