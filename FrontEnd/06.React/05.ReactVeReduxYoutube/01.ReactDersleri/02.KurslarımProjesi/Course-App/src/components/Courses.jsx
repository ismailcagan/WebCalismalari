import { Row, Col, Card, CardBody, CardTitle, CardText, CardImg, Badge, Button } from 'reactstrap';

function CourseList({ Data }) {
    return (
        <Row className="g-3 my-4">
            {Data.map(course => (
                <Col key={course.id} xs="12" sm="6" lg="4" xl="3">
                    <Card className="h-100 shadow-sm">
                        <CardImg
                            top
                            src={course.image}
                            alt={course.title}
                            style={{ height: '180px', objectFit: 'cover' }}
                        />
                        <CardBody className="d-flex flex-column">
                            <div className="d-flex justify-content-between align-items-start mb-2">
                                <CardTitle tag="h5" className="mb-0">
                                    {course.title}
                                </CardTitle>
                                <Badge color="primary" pill>
                                    {course.price} ₺
                                </Badge>
                            </div>

                            <CardText className="text-muted small mb-3">
                                {course.description}
                            </CardText>

                            <Button
                                color="danger"
                                size="sm"
                                tag="a"
                                href={course.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-auto"
                            >
                                İzle
                            </Button>
                        </CardBody>
                    </Card>
                </Col>
            ))}
        </Row>
    );
}

export default CourseList;