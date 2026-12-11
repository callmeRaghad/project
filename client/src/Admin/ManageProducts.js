import {
  Button,
  Container,
  Row,
  Col,
  Table,
} from "reactstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { productSchemaValidation } from "../Validation/ProductSchema";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addProduct, deleteProduct, newProduct } from "../Feature/ProductSlice";
import { useState } from "react";

const ManageProdutcs = () => {
  const productList = useSelector((state) => state.vinyls.value);
  const dispatch = useDispatch();

    const [id, setId] = useState('');
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [images, setImages] = useState('');
    const [genre, setGenre] = useState('');
    const [format, setFormat] = useState('');
    const [releaseDate, setReleaseDate] = useState('');
    const [limitedEdition, setLimitedEdition] = useState('');

    const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(productSchemaValidation),
  });

  const onSubmit = (data) => {
    const newVinyl = {
      id: data.id,
      title: data.title,
      price: data.price,
      images: data.images,
      genre: data.genre,
      format: data.format,
      releaseDate: data.releaseDate.toISOString().slice(0, 10),
      limitedEdition: data.limitedEdition,
    };

    dispatch(newProduct(newVinyl)); // send to Redux
    alert('Added..')
  };

  const handleDelete = (id) => {
    alert("Are you sure you want to delete this product?");
    dispatch(deleteProduct(id));
  };

  return (
    <Container fluid>
      <Row>
        <Col md={12} className="adminPage">
        </Col>
      </Row>
      <Row>
        <Col md={4}>
          <form className="admin-login-form" onSubmit={handleSubmit(onSubmit)}>
            <h4 className="login-title"> Add Product</h4>
            <section>
              <div>
                <input
                  className="form-control"
                  placeholder="Product id..."
                  {...register("id", {
                    onChange: (e) => setId(e.target.value)
                  })}
                />
                <small className="text-danger">{errors.id?.message}</small>
              </div>
              <br />

              <div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Title..."
                  {...register("title", {
                    onChange: (e) => setTitle(e.target.value)
                  })}
                />
                <small className="text-danger">{errors.title?.message}</small>
              </div>
              <br />

              <div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Price (OMR)..."
                  {...register("price", {
                    onChange: (e) => setPrice(e.target.value)
                  })}
                />
                <small className="text-danger">{errors.price?.message}</small>
              </div>
              <br />

              <div>
                <select className="form-select" defaultValue="" {...register("genre", {
                  onChange: (e) => setFormat(e.target.value)
                })}>
                  <option value="" disabled>Select genre...</option>
                  <option value="Pop">Pop</option>
                  <option value="Rock">Rock</option>
                  <option value="Soundtrack">Soundtrack</option>
                  <option value="Indie">Indie</option>
                </select>
                <small className="text-danger">{errors.genre?.message}</small>
              </div>
              <br />

              <div>
                <label className="me-3">Format:</label>
                <label className="me-3">
                  <input type="radio" value="Standard" {...register("format", {
                    onChange: (e) => setFormat(e.target.value)
                  })} /> Standard
                </label>
                <label>
                  <input type="radio" value="Double LP" {...register("format", {
                    onChange: (e) => setFormat(e.target.value)
                  })} /> Double LP
                </label>
                <br />
                <small className="text-danger">{errors.format?.message}</small>
              </div>
              <br />

              <div>
                <label>Release date:</label>
                <input
                  type="date"
                  className="form-control"
                  {...register("releaseDate", {
                    onChange: (e) => setReleaseDate(e.target.value)
                  })}
                />
                <small className="text-danger">{errors.releaseDate?.message}</small>
              </div>
              <br />

              <div>
                <label>
                  <input type="checkbox" {...register("limitedEdition", {
                    onChange: (e) => setLimitedEdition(e.target.value)
                  })} /> Limited edition
                </label>
              </div>
              <br />

              <div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Image URL..."
                  {...register("images", {
                    onChange: (e) => setImages(e.target.value)
                  })}
                />
                <small className="text-danger">{errors.images?.message}</small>
              </div>
              <br />

              <Button type="submit" className="login">
                Save Product
              </Button>
            </section>
          </form>
        </Col>
        <Col md={8}>
          <Table>
            <thead >
              <tr>
                <th>ID</th>
                <th>Album</th>
                <th>Title</th>
                <th>Genre</th>
                <th>Price</th>
              </tr>
            </thead>

            <tbody>
              {productList.map(
                (product) => (
                  <tr key={product.id} className="product-title">
                    <td>{product.id}</td>
                    <td><img src={product.images} className="img-small" alt={product.title} /></td>
                    <td>{product.title}</td>
                    <td>{product.genre || "-"}</td>
                    <td>{product.price} OMR</td>
                    <td>
                      <Button color="danger" onClick={() => handleDelete(product.id)}>
                        Delete
                      </Button>
                    </td>
                    <td>
                      <Link to={`/update/${product.id}`}>
                      <Button color="primary">Update</Button>
                      </Link>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  );
};

export default ManageProdutcs;
