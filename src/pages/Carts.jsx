import "./carts.css"
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
const Carts = ({ carts, setCarts }) => {
    return (
        <div className="carts-container">
            <div className="carts-itemps-container">
                {carts.map((cart) => {
                    return (
                        <Card style={{ width: "18rem" }} key={cart.id}>
                            <Card.Img variant="top" src={cart.thumbnailUrl} />
                            <Card.Body>
                                <Card.Title>{cart.title}</Card.Title>
                                <Card.Text>
                                    <b>${cart.price.toFixed(2)}</b>
                                </Card.Text>
                                <Button variant="outline-primary" onClick={() => {
                                    setCarts(carts.filter((c) =>  c.id !== cart.id))
                                }}>Remove from Carts</Button>
                            </Card.Body>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default Carts;
