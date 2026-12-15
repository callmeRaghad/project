
import {
  Button,
  Container,
  Row,
  Col,
} from "reactstrap";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { productSchemaValidation } from "../Validation/ProductSchema";
import { useSelector, useDispatch } from "react-redux";
import { updateProduct, getProducts } from "../Feature/ProductSlice";
import { useParams, useNavigate } from "react-router-dom";

const UpdateProduct = () => {

  const productList = useSelector((state) => [
    ...(state.vinyls.value || []),
    ...(state.vinyls.databaseProducts || [])
  ]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { prod_id } = useParams();

  const findProductById = (productId) => {
    return productList.find(
      (product) => String(product.id) === String(productId)
    );
  };

  const productToUpdate = findProductById(prod_id);

  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState("");
  const [genre, setGenre] = useState("");
  const [format, setFormat] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [limitedEdition, setLimitedEdition] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(productSchemaValidation),
  });

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  useEffect(() => {
    if (productToUpdate) {
      setId(productToUpdate.id || "");
      setTitle(productToUpdate.title || "");
      setPrice(productToUpdate.price || "");
      setImages(productToUpdate.images || "");
      setGenre(productToUpdate.genre || "");
      setFormat(productToUpdate.format || "");
      setReleaseDate(
        productToUpdate.releaseDate
          ? new Date(productToUpdate.releaseDate).toISOString().slice(0, 10)
          : ""
      );
      setLimitedEdition(productToUpdate.limitedEdition || false);
      reset(productToUpdate);
    }
  }, [productToUpdate, reset]);

  const handleUpdate = async (data) => {
    const updatedVinyl = {
      id: id,
      title: title,
      price: Number(price),
      images: images,
      genre: genre,
      format: format,
      releaseDate: releaseDate,
      limitedEdition: limitedEdition,
    };

    try {
      const result = await dispatch(updateProduct(updatedVinyl));

      if (updateProduct.fulfilled.match(result)) {
        alert("Product Updated!");
        navigate("/manage");
      } else {
        alert("Failed to update product.");
      }

    } catch (error) {
      console.log(error);
    }
  };

  if (!productToUpdate) {
    return <h4 className="text-center mt-4">Product not found.</h4>;
  }

  return (
    <Container fluid className="admin-login">

      <Row className="justify-content-center">
        <Col md={12} className="adminPage">
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col md={4}>

          <form
            className="admin-login-form"
            onSubmit={handleSubmit(handleUpdate)}
          >

            <h4 className="login-title">Update Product</h4>

            <section>

              <div>
                <input
                  placeholder="Product id..."
                  value={id}
                  {...register("id", {
                    onChange: (e) => setId(e.target.value),
                  })}
                />
                <small className="text-danger">
                  {errors.id?.message}
                </small>
              </div>
              <br />

              <div>
                <input
                  type="text"
                  placeholder="Title..."
                  value={title}
                  {...register("title", {
                    onChange: (e) => setTitle(e.target.value),
                  })}
                />
                <small className="text-danger">
                  {errors.title?.message}
                </small>
              </div>
              <br />

              <div>
                <input
                  type="number"
                  placeholder="Price (OMR)..."
                  value={price}
                  {...register("price", {
                    onChange: (e) => setPrice(e.target.value),
                  })}
                />
                <small className="text-danger">
                  {errors.price?.message}
                </small>
              </div>
              <br />

              <div>
                <select
                  value={genre}
                  {...register("genre", {
                    onChange: (e) => setGenre(e.target.value),
                  })}
                >
                  <option value="">Select genre...</option>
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
                    checked={format === "Standard"}
                    {...register("format", {
                      onChange: (e) => setFormat(e.target.value),
                    })}
                  /> Standard
                </label>

                <label>
                  <input
                    type="radio"
                    value="Double LP"
                    checked={format === "Double LP"}
                    {...register("format", {
                      onChange: (e) => setFormat(e.target.value),
                    })}
                  /> Double LP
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
                  value={releaseDate}
                  {...register("releaseDate", {
                    onChange: (e) => setReleaseDate(e.target.value),
                  })}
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
                    checked={limitedEdition}
                    {...register("limitedEdition", {
                      onChange: (e) => setLimitedEdition(e.target.checked),
                    })}
                  /> Limited edition
                </label>
              </div>
              <br />

              <div>
                <input
                  type="text"
                  placeholder="Image URL..."
                  value={images}
                  {...register("images", {
                    onChange: (e) => setImages(e.target.value),
                  })}
                />
                <small className="text-danger">
                  {errors.images?.message}
                </small>
              </div>
              <br />

              <Button type="submit" className="login">
                Update Product
              </Button>

            </section>
          </form>

        </Col>
      </Row>

    </Container>
  );
};

export default UpdateProduct;
