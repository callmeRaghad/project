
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

import {
  deleteProduct,
  newProduct,
  getProducts
} from "../Feature/ProductSlice";

import { useEffect } from "react";

const ManageProdutcs = () => {

  const vinylData = useSelector(
    (state) => state.vinyls.value
  ) || [];

  const mongoProducts = useSelector(
    (state) => state.vinyls.databaseProducts
  ) || [];

  const productList = [...vinylData, ...mongoProducts];

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(productSchemaValidation),
  });

  const onSubmit = async (data) => {

    const newVinyl = {
      id: Number(data.id),
      title: data.title,
      price: Number(data.price),
      images: data.images,
      genre: data.genre,
      format: data.format,
      releaseDate: data.releaseDate,
      limitedEdition: data.limitedEdition ? "Yes" : "No",
    };

    try {
      await dispatch(newProduct(newVinyl)).unwrap();
      alert("Added successfully!");
    } catch (error) {
      alert("Failed to add product.");
    }
  };

  const handleDelete = (id) => {

    if (window.confirm("Are you sure you want to delete this product?")) {

      dispatch(deleteProduct(id)).then((result) => {
        if (deleteProduct.fulfilled.match(result)) {
          dispatch(getProducts());
        } else {
          alert("Failed to delete product.");
        }
      });

    }
  };

  return (
    <Container fluid>

      <Row>
        <Col md={12} className="adminPage"></Col>
      </Row>

      <Row>

        <Col md={4}>

          <form
            className="admin-login-form"
            onSubmit={handleSubmit(onSubmit)}
          >

            <h4 className="login-title">Add Product</h4>

            <section>

              <div>
                <input
                  className="form-control"
                  placeholder="Product id..."
                  {...register("id")}
                />
                <small className="text-danger">
                  {errors.id?.message}
                </small>
              </div>

              <br />

              <div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Title..."
                  {...register("title")}
                />
                <small className="text-danger">
                  {errors.title?.message}
                </small>
              </div>

              <br />

              <div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Price (OMR)..."
                  {...register("price")}
                />
                <small className="text-danger">
                  {errors.price?.message}
                </small>
              </div>

              <br />

              <div>
                <select
                  className="form-select"
                  defaultValue=""
                  {...register("genre")}
                >
                  <option value="" disabled>
                    Select genre...
                  </option>
                  <option value="Pop">Pop</option>
                  <option value="Rock">Rock</option>
                  <option value="Soundtrack">Soundtrack</option>
                  <option value="Alt-R&B">Alt-R&B</option>
                </select>

                <small className="text-danger">
                  {errors.genre?.message}
                </small>
              </div>

              <br />

              <div>
                <label className="me-3">Format:</label>

                <label className="me-3">
                  <input
                    type="radio"
                    value="Standard"
                    {...register("format")}
                  />
                  {" "}Standard
                </label>

                <label>
                  <input
                    type="radio"
                    value="Double LP"
                    {...register("format")}
                  />
                  {" "}Double LP
                </label>

                <br />

                <small className="text-danger">
                  {errors.format?.message}
                </small>
              </div>

              <br />

              <div>
                <label>Release date:</label>

                <input
                  type="date"
                  className="form-control"
                  {...register("releaseDate")}
                />

                <small className="text-danger">
                  {errors.releaseDate?.message}
                </small>
              </div>

              <br />

              <div>
                <label>
                  <input
                    type="checkbox"
                    {...register("limitedEdition")}
                  />
                  {" "}Limited edition
                </label>
              </div>

              <br />

              <div>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Image URL..."
                  {...register("images")}
                />

                <small className="text-danger">
                  {errors.images?.message}
                </small>
              </div>

              <br />

              <Button type="submit" className="login">
                Save Product
              </Button>

            </section>

          </form>

        </Col>

        <Col md={8}>

          <Table responsive>

            <thead>
              <tr>
                <th>ID</th>
                <th>Album</th>
                <th>Title</th>
                <th>Genre</th>
                <th>Price</th>
                <th>Delete</th>
                <th>Update</th>
              </tr>
            </thead>

            <tbody>

              {productList.map((product, index) => (

                <tr
                  key={`${product._id || product.id}-${index}`}
                  className="product-title"
                >

                  <td>{product.id}</td>

                  <td>
                    <img
                      src={product.images}
                      className="img-small"
                      alt={product.title}
                    />
                  </td>

                  <td>{product.title}</td>

                  <td>{product.genre || "-"}</td>

                  <td>{product.price} OMR</td>

                  <td>
                    <Button
                      color="danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </Button>
                  </td>

                  <td>
                    <Link to={`/update/${product.id}`}>
                      <Button color="primary">
                        Update
                      </Button>
                    </Link>
                  </td>

                </tr>

              ))}

            </tbody>

          </Table>

        </Col>

      </Row>

    </Container>
  );
};

export default ManageProdutcs;
