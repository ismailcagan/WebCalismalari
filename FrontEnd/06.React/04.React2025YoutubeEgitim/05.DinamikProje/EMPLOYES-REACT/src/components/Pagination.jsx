import { Pagination as RSPagination, PaginationItem, PaginationLink, Col } from "reactstrap";

function Pagination({ currentPage, totalPages, employees, onPageChange }) {
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    return (
        <div className="d-flex justify-content-between align-items-center mt-3">
            <Col md="auto">
                Toplam Çalışan: <b>{employees.length}</b> — Sayfa: <b>{currentPage}</b> / <b>{totalPages}</b>
            </Col>

            <Col md="auto">
                <RSPagination>
                    {/* Önceki butonu */}
                    <PaginationItem disabled={currentPage === 1}>
                        <PaginationLink onClick={() => onPageChange(currentPage - 1)} previous />
                    </PaginationItem>

                    {/* Sayfa numaraları */}
                    {pageNumbers.map(number => (
                        <PaginationItem key={number} active={currentPage === number}>
                            <PaginationLink onClick={() => onPageChange(number)}>
                                {number}
                            </PaginationLink>
                        </PaginationItem>
                    ))}

                    {/* Sonraki butonu */}
                    <PaginationItem disabled={currentPage === totalPages}>
                        <PaginationLink onClick={() => onPageChange(currentPage + 1)} next />
                    </PaginationItem>
                </RSPagination>
            </Col>
        </div>
    );
}

export default Pagination;