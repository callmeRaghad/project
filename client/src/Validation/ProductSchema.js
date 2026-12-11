import * as yup from "yup";

// Rules for the Add Product form. yup checks every field before the form is submitted.
export const productSchemaValidation = yup.object().shape({
    id: yup
    .number()
    .typeError('ID must be a number')
    .positive('ID must be greater than 0')
    .integer('ID must be a whole number')
    .required(),

    title: yup
    .string()
    .required('Title is required with at least 4 letters')
    .min(4, 'Title must be at least 4 letters'),

    price: yup
    .number()
    .typeError('Price must be a number')
    .positive('Price must be greater than 0')
    .required(),

    // Dropdown
    genre: yup
    .string()
    .required('Please select a genre'),

    // Radio buttons (value is null if nothing is picked, so we show our own message)
    format: yup
    .string()
    .nullable()
    .required('Please choose a format')
    .typeError('Please choose a format'),

    // Date picker
    releaseDate: yup
    .date()
    .typeError('Please pick a release date')
    .required('Please pick a release date'),

    // Checkbox (true / false)
    limitedEdition: yup.boolean(),

    images: yup
    .string()
    .url('Enter a valid image URL (starting with https://)')
    .required('Image URL is required'),
});
