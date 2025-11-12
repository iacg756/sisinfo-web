export enum SortOrder {
    ASC = 'ASC',
    DESC = 'DESC',
}

export interface PaginationQueryDto {
    page?: number;
    limit?: number;
    sortField?: string;
    sortOrder?: SortOrder;
    search?: string;
    searchFields?: string[];
}

