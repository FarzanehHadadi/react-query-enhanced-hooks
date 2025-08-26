import * as Yup from 'yup';

export const userArraySchema = Yup.object().shape({
  data: Yup.array()
    .of(
      Yup.object().shape({
        name: Yup.string().required('Name is required'),
        age: Yup.number()
          .required('Age is required')
          .min(0, 'Age must be non-negative'),
      })
    )
    .required('Data array is required'),
});
