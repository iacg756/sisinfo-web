export enum SortOrder {
    ASC = 'ASC',
    DESC = 'DESC',
}

export class PaginationQueryDto {
    page: number = 1;
    limit?: number = 10;
    sortField?: string;
    sortOrder?: SortOrder = SortOrder.ASC;
    search?: string;
    searchFields?: string[];
    filter?: Record<string, unknown>;
}



