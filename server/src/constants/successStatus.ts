export const createdSuccessfully = (field?: string) => {
  return `${field && `${field.toUpperCase()}_`}CREATED_SUCCESSFULLY`
}
export const updatedSuccessfully = (field?: string) => {
  return `${field && `${field.toUpperCase()}_`}UPDATED_SUCCESSFULLY`
}

export const deletedSuccessfully = (field?: string) => {
  return `${field && `${field.toUpperCase()}_`}DELETED_SUCCESSFULLY`
}
