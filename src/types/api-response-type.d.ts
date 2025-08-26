interface responseType {
    code: number
    data: unknown
    message: string
}
interface errorType {
    response: { data: { error: { code: number; message: string } } }
}

interface pagingType {
    pageNumber: number
    pageSize: number
    firstPage: string
    lastPage: string
    totalPages: number
    totalRecords: number
    nextPage: string
}
