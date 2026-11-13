import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BookTemplateModel = runtime.Types.Result.DefaultSelection<Prisma.$BookTemplatePayload>;
export type AggregateBookTemplate = {
    _count: BookTemplateCountAggregateOutputType | null;
    _avg: BookTemplateAvgAggregateOutputType | null;
    _sum: BookTemplateSumAggregateOutputType | null;
    _min: BookTemplateMinAggregateOutputType | null;
    _max: BookTemplateMaxAggregateOutputType | null;
};
export type BookTemplateAvgAggregateOutputType = {
    rating: number | null;
};
export type BookTemplateSumAggregateOutputType = {
    rating: number | null;
};
export type BookTemplateMinAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    title: string | null;
    author: string | null;
    description: string | null;
    picture: string | null;
    rating: number | null;
};
export type BookTemplateMaxAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    title: string | null;
    author: string | null;
    description: string | null;
    picture: string | null;
    rating: number | null;
};
export type BookTemplateCountAggregateOutputType = {
    id: number;
    createdAt: number;
    updatedAt: number;
    title: number;
    author: number;
    description: number;
    picture: number;
    rating: number;
    _all: number;
};
export type BookTemplateAvgAggregateInputType = {
    rating?: true;
};
export type BookTemplateSumAggregateInputType = {
    rating?: true;
};
export type BookTemplateMinAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    title?: true;
    author?: true;
    description?: true;
    picture?: true;
    rating?: true;
};
export type BookTemplateMaxAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    title?: true;
    author?: true;
    description?: true;
    picture?: true;
    rating?: true;
};
export type BookTemplateCountAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    title?: true;
    author?: true;
    description?: true;
    picture?: true;
    rating?: true;
    _all?: true;
};
export type BookTemplateAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookTemplateWhereInput;
    orderBy?: Prisma.BookTemplateOrderByWithRelationInput | Prisma.BookTemplateOrderByWithRelationInput[];
    cursor?: Prisma.BookTemplateWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BookTemplateCountAggregateInputType;
    _avg?: BookTemplateAvgAggregateInputType;
    _sum?: BookTemplateSumAggregateInputType;
    _min?: BookTemplateMinAggregateInputType;
    _max?: BookTemplateMaxAggregateInputType;
};
export type GetBookTemplateAggregateType<T extends BookTemplateAggregateArgs> = {
    [P in keyof T & keyof AggregateBookTemplate]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBookTemplate[P]> : Prisma.GetScalarType<T[P], AggregateBookTemplate[P]>;
};
export type BookTemplateGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookTemplateWhereInput;
    orderBy?: Prisma.BookTemplateOrderByWithAggregationInput | Prisma.BookTemplateOrderByWithAggregationInput[];
    by: Prisma.BookTemplateScalarFieldEnum[] | Prisma.BookTemplateScalarFieldEnum;
    having?: Prisma.BookTemplateScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BookTemplateCountAggregateInputType | true;
    _avg?: BookTemplateAvgAggregateInputType;
    _sum?: BookTemplateSumAggregateInputType;
    _min?: BookTemplateMinAggregateInputType;
    _max?: BookTemplateMaxAggregateInputType;
};
export type BookTemplateGroupByOutputType = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    author: string;
    description: string;
    picture: string;
    rating: number;
    _count: BookTemplateCountAggregateOutputType | null;
    _avg: BookTemplateAvgAggregateOutputType | null;
    _sum: BookTemplateSumAggregateOutputType | null;
    _min: BookTemplateMinAggregateOutputType | null;
    _max: BookTemplateMaxAggregateOutputType | null;
};
export type GetBookTemplateGroupByPayload<T extends BookTemplateGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BookTemplateGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BookTemplateGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BookTemplateGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BookTemplateGroupByOutputType[P]>;
}>>;
export type BookTemplateWhereInput = {
    AND?: Prisma.BookTemplateWhereInput | Prisma.BookTemplateWhereInput[];
    OR?: Prisma.BookTemplateWhereInput[];
    NOT?: Prisma.BookTemplateWhereInput | Prisma.BookTemplateWhereInput[];
    id?: Prisma.StringFilter<"BookTemplate"> | string;
    createdAt?: Prisma.DateTimeFilter<"BookTemplate"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BookTemplate"> | Date | string;
    title?: Prisma.StringFilter<"BookTemplate"> | string;
    author?: Prisma.StringFilter<"BookTemplate"> | string;
    description?: Prisma.StringFilter<"BookTemplate"> | string;
    picture?: Prisma.StringFilter<"BookTemplate"> | string;
    rating?: Prisma.FloatFilter<"BookTemplate"> | number;
    genres?: Prisma.GenreListRelationFilter;
};
export type BookTemplateOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    author?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
    genres?: Prisma.GenreOrderByRelationAggregateInput;
};
export type BookTemplateWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    title?: string;
    AND?: Prisma.BookTemplateWhereInput | Prisma.BookTemplateWhereInput[];
    OR?: Prisma.BookTemplateWhereInput[];
    NOT?: Prisma.BookTemplateWhereInput | Prisma.BookTemplateWhereInput[];
    createdAt?: Prisma.DateTimeFilter<"BookTemplate"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BookTemplate"> | Date | string;
    author?: Prisma.StringFilter<"BookTemplate"> | string;
    description?: Prisma.StringFilter<"BookTemplate"> | string;
    picture?: Prisma.StringFilter<"BookTemplate"> | string;
    rating?: Prisma.FloatFilter<"BookTemplate"> | number;
    genres?: Prisma.GenreListRelationFilter;
}, "id" | "title">;
export type BookTemplateOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    author?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
    _count?: Prisma.BookTemplateCountOrderByAggregateInput;
    _avg?: Prisma.BookTemplateAvgOrderByAggregateInput;
    _max?: Prisma.BookTemplateMaxOrderByAggregateInput;
    _min?: Prisma.BookTemplateMinOrderByAggregateInput;
    _sum?: Prisma.BookTemplateSumOrderByAggregateInput;
};
export type BookTemplateScalarWhereWithAggregatesInput = {
    AND?: Prisma.BookTemplateScalarWhereWithAggregatesInput | Prisma.BookTemplateScalarWhereWithAggregatesInput[];
    OR?: Prisma.BookTemplateScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BookTemplateScalarWhereWithAggregatesInput | Prisma.BookTemplateScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"BookTemplate"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"BookTemplate"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"BookTemplate"> | Date | string;
    title?: Prisma.StringWithAggregatesFilter<"BookTemplate"> | string;
    author?: Prisma.StringWithAggregatesFilter<"BookTemplate"> | string;
    description?: Prisma.StringWithAggregatesFilter<"BookTemplate"> | string;
    picture?: Prisma.StringWithAggregatesFilter<"BookTemplate"> | string;
    rating?: Prisma.FloatWithAggregatesFilter<"BookTemplate"> | number;
};
export type BookTemplateCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    author: string;
    description: string;
    picture: string;
    rating?: number;
    genres?: Prisma.GenreCreateNestedManyWithoutBookTemplatesInput;
};
export type BookTemplateUncheckedCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    author: string;
    description: string;
    picture: string;
    rating?: number;
    genres?: Prisma.GenreUncheckedCreateNestedManyWithoutBookTemplatesInput;
};
export type BookTemplateUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    author?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    rating?: Prisma.FloatFieldUpdateOperationsInput | number;
    genres?: Prisma.GenreUpdateManyWithoutBookTemplatesNestedInput;
};
export type BookTemplateUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    author?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    rating?: Prisma.FloatFieldUpdateOperationsInput | number;
    genres?: Prisma.GenreUncheckedUpdateManyWithoutBookTemplatesNestedInput;
};
export type BookTemplateCreateManyInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    author: string;
    description: string;
    picture: string;
    rating?: number;
};
export type BookTemplateUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    author?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    rating?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type BookTemplateUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    author?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    rating?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type BookTemplateListRelationFilter = {
    every?: Prisma.BookTemplateWhereInput;
    some?: Prisma.BookTemplateWhereInput;
    none?: Prisma.BookTemplateWhereInput;
};
export type BookTemplateOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BookTemplateCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    author?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
};
export type BookTemplateAvgOrderByAggregateInput = {
    rating?: Prisma.SortOrder;
};
export type BookTemplateMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    author?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
};
export type BookTemplateMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    author?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
};
export type BookTemplateSumOrderByAggregateInput = {
    rating?: Prisma.SortOrder;
};
export type BookTemplateCreateNestedManyWithoutGenresInput = {
    create?: Prisma.XOR<Prisma.BookTemplateCreateWithoutGenresInput, Prisma.BookTemplateUncheckedCreateWithoutGenresInput> | Prisma.BookTemplateCreateWithoutGenresInput[] | Prisma.BookTemplateUncheckedCreateWithoutGenresInput[];
    connectOrCreate?: Prisma.BookTemplateCreateOrConnectWithoutGenresInput | Prisma.BookTemplateCreateOrConnectWithoutGenresInput[];
    connect?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
};
export type BookTemplateUncheckedCreateNestedManyWithoutGenresInput = {
    create?: Prisma.XOR<Prisma.BookTemplateCreateWithoutGenresInput, Prisma.BookTemplateUncheckedCreateWithoutGenresInput> | Prisma.BookTemplateCreateWithoutGenresInput[] | Prisma.BookTemplateUncheckedCreateWithoutGenresInput[];
    connectOrCreate?: Prisma.BookTemplateCreateOrConnectWithoutGenresInput | Prisma.BookTemplateCreateOrConnectWithoutGenresInput[];
    connect?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
};
export type BookTemplateUpdateManyWithoutGenresNestedInput = {
    create?: Prisma.XOR<Prisma.BookTemplateCreateWithoutGenresInput, Prisma.BookTemplateUncheckedCreateWithoutGenresInput> | Prisma.BookTemplateCreateWithoutGenresInput[] | Prisma.BookTemplateUncheckedCreateWithoutGenresInput[];
    connectOrCreate?: Prisma.BookTemplateCreateOrConnectWithoutGenresInput | Prisma.BookTemplateCreateOrConnectWithoutGenresInput[];
    upsert?: Prisma.BookTemplateUpsertWithWhereUniqueWithoutGenresInput | Prisma.BookTemplateUpsertWithWhereUniqueWithoutGenresInput[];
    set?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
    disconnect?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
    delete?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
    connect?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
    update?: Prisma.BookTemplateUpdateWithWhereUniqueWithoutGenresInput | Prisma.BookTemplateUpdateWithWhereUniqueWithoutGenresInput[];
    updateMany?: Prisma.BookTemplateUpdateManyWithWhereWithoutGenresInput | Prisma.BookTemplateUpdateManyWithWhereWithoutGenresInput[];
    deleteMany?: Prisma.BookTemplateScalarWhereInput | Prisma.BookTemplateScalarWhereInput[];
};
export type BookTemplateUncheckedUpdateManyWithoutGenresNestedInput = {
    create?: Prisma.XOR<Prisma.BookTemplateCreateWithoutGenresInput, Prisma.BookTemplateUncheckedCreateWithoutGenresInput> | Prisma.BookTemplateCreateWithoutGenresInput[] | Prisma.BookTemplateUncheckedCreateWithoutGenresInput[];
    connectOrCreate?: Prisma.BookTemplateCreateOrConnectWithoutGenresInput | Prisma.BookTemplateCreateOrConnectWithoutGenresInput[];
    upsert?: Prisma.BookTemplateUpsertWithWhereUniqueWithoutGenresInput | Prisma.BookTemplateUpsertWithWhereUniqueWithoutGenresInput[];
    set?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
    disconnect?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
    delete?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
    connect?: Prisma.BookTemplateWhereUniqueInput | Prisma.BookTemplateWhereUniqueInput[];
    update?: Prisma.BookTemplateUpdateWithWhereUniqueWithoutGenresInput | Prisma.BookTemplateUpdateWithWhereUniqueWithoutGenresInput[];
    updateMany?: Prisma.BookTemplateUpdateManyWithWhereWithoutGenresInput | Prisma.BookTemplateUpdateManyWithWhereWithoutGenresInput[];
    deleteMany?: Prisma.BookTemplateScalarWhereInput | Prisma.BookTemplateScalarWhereInput[];
};
export type BookTemplateCreateWithoutGenresInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    author: string;
    description: string;
    picture: string;
    rating?: number;
};
export type BookTemplateUncheckedCreateWithoutGenresInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    author: string;
    description: string;
    picture: string;
    rating?: number;
};
export type BookTemplateCreateOrConnectWithoutGenresInput = {
    where: Prisma.BookTemplateWhereUniqueInput;
    create: Prisma.XOR<Prisma.BookTemplateCreateWithoutGenresInput, Prisma.BookTemplateUncheckedCreateWithoutGenresInput>;
};
export type BookTemplateUpsertWithWhereUniqueWithoutGenresInput = {
    where: Prisma.BookTemplateWhereUniqueInput;
    update: Prisma.XOR<Prisma.BookTemplateUpdateWithoutGenresInput, Prisma.BookTemplateUncheckedUpdateWithoutGenresInput>;
    create: Prisma.XOR<Prisma.BookTemplateCreateWithoutGenresInput, Prisma.BookTemplateUncheckedCreateWithoutGenresInput>;
};
export type BookTemplateUpdateWithWhereUniqueWithoutGenresInput = {
    where: Prisma.BookTemplateWhereUniqueInput;
    data: Prisma.XOR<Prisma.BookTemplateUpdateWithoutGenresInput, Prisma.BookTemplateUncheckedUpdateWithoutGenresInput>;
};
export type BookTemplateUpdateManyWithWhereWithoutGenresInput = {
    where: Prisma.BookTemplateScalarWhereInput;
    data: Prisma.XOR<Prisma.BookTemplateUpdateManyMutationInput, Prisma.BookTemplateUncheckedUpdateManyWithoutGenresInput>;
};
export type BookTemplateScalarWhereInput = {
    AND?: Prisma.BookTemplateScalarWhereInput | Prisma.BookTemplateScalarWhereInput[];
    OR?: Prisma.BookTemplateScalarWhereInput[];
    NOT?: Prisma.BookTemplateScalarWhereInput | Prisma.BookTemplateScalarWhereInput[];
    id?: Prisma.StringFilter<"BookTemplate"> | string;
    createdAt?: Prisma.DateTimeFilter<"BookTemplate"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BookTemplate"> | Date | string;
    title?: Prisma.StringFilter<"BookTemplate"> | string;
    author?: Prisma.StringFilter<"BookTemplate"> | string;
    description?: Prisma.StringFilter<"BookTemplate"> | string;
    picture?: Prisma.StringFilter<"BookTemplate"> | string;
    rating?: Prisma.FloatFilter<"BookTemplate"> | number;
};
export type BookTemplateUpdateWithoutGenresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    author?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    rating?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type BookTemplateUncheckedUpdateWithoutGenresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    author?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    rating?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type BookTemplateUncheckedUpdateManyWithoutGenresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    author?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    rating?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type BookTemplateCountOutputType = {
    genres: number;
};
export type BookTemplateCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    genres?: boolean | BookTemplateCountOutputTypeCountGenresArgs;
};
export type BookTemplateCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateCountOutputTypeSelect<ExtArgs> | null;
};
export type BookTemplateCountOutputTypeCountGenresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GenreWhereInput;
};
export type BookTemplateSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    title?: boolean;
    author?: boolean;
    description?: boolean;
    picture?: boolean;
    rating?: boolean;
    genres?: boolean | Prisma.BookTemplate$genresArgs<ExtArgs>;
    _count?: boolean | Prisma.BookTemplateCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["bookTemplate"]>;
export type BookTemplateSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    title?: boolean;
    author?: boolean;
    description?: boolean;
    picture?: boolean;
    rating?: boolean;
}, ExtArgs["result"]["bookTemplate"]>;
export type BookTemplateSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    title?: boolean;
    author?: boolean;
    description?: boolean;
    picture?: boolean;
    rating?: boolean;
}, ExtArgs["result"]["bookTemplate"]>;
export type BookTemplateSelectScalar = {
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    title?: boolean;
    author?: boolean;
    description?: boolean;
    picture?: boolean;
    rating?: boolean;
};
export type BookTemplateOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "title" | "author" | "description" | "picture" | "rating", ExtArgs["result"]["bookTemplate"]>;
export type BookTemplateInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    genres?: boolean | Prisma.BookTemplate$genresArgs<ExtArgs>;
    _count?: boolean | Prisma.BookTemplateCountOutputTypeDefaultArgs<ExtArgs>;
};
export type BookTemplateIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type BookTemplateIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $BookTemplatePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "BookTemplate";
    objects: {
        genres: Prisma.$GenrePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        author: string;
        description: string;
        picture: string;
        rating: number;
    }, ExtArgs["result"]["bookTemplate"]>;
    composites: {};
};
export type BookTemplateGetPayload<S extends boolean | null | undefined | BookTemplateDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload, S>;
export type BookTemplateCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BookTemplateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BookTemplateCountAggregateInputType | true;
};
export interface BookTemplateDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['BookTemplate'];
        meta: {
            name: 'BookTemplate';
        };
    };
    findUnique<T extends BookTemplateFindUniqueArgs>(args: Prisma.SelectSubset<T, BookTemplateFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BookTemplateClient<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BookTemplateFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BookTemplateFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BookTemplateClient<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BookTemplateFindFirstArgs>(args?: Prisma.SelectSubset<T, BookTemplateFindFirstArgs<ExtArgs>>): Prisma.Prisma__BookTemplateClient<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BookTemplateFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BookTemplateFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BookTemplateClient<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BookTemplateFindManyArgs>(args?: Prisma.SelectSubset<T, BookTemplateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BookTemplateCreateArgs>(args: Prisma.SelectSubset<T, BookTemplateCreateArgs<ExtArgs>>): Prisma.Prisma__BookTemplateClient<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BookTemplateCreateManyArgs>(args?: Prisma.SelectSubset<T, BookTemplateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BookTemplateCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BookTemplateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BookTemplateDeleteArgs>(args: Prisma.SelectSubset<T, BookTemplateDeleteArgs<ExtArgs>>): Prisma.Prisma__BookTemplateClient<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BookTemplateUpdateArgs>(args: Prisma.SelectSubset<T, BookTemplateUpdateArgs<ExtArgs>>): Prisma.Prisma__BookTemplateClient<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BookTemplateDeleteManyArgs>(args?: Prisma.SelectSubset<T, BookTemplateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BookTemplateUpdateManyArgs>(args: Prisma.SelectSubset<T, BookTemplateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BookTemplateUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BookTemplateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BookTemplateUpsertArgs>(args: Prisma.SelectSubset<T, BookTemplateUpsertArgs<ExtArgs>>): Prisma.Prisma__BookTemplateClient<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BookTemplateCountArgs>(args?: Prisma.Subset<T, BookTemplateCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BookTemplateCountAggregateOutputType> : number>;
    aggregate<T extends BookTemplateAggregateArgs>(args: Prisma.Subset<T, BookTemplateAggregateArgs>): Prisma.PrismaPromise<GetBookTemplateAggregateType<T>>;
    groupBy<T extends BookTemplateGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BookTemplateGroupByArgs['orderBy'];
    } : {
        orderBy?: BookTemplateGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BookTemplateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBookTemplateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BookTemplateFieldRefs;
}
export interface Prisma__BookTemplateClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    genres<T extends Prisma.BookTemplate$genresArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BookTemplate$genresArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BookTemplateFieldRefs {
    readonly id: Prisma.FieldRef<"BookTemplate", 'String'>;
    readonly createdAt: Prisma.FieldRef<"BookTemplate", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"BookTemplate", 'DateTime'>;
    readonly title: Prisma.FieldRef<"BookTemplate", 'String'>;
    readonly author: Prisma.FieldRef<"BookTemplate", 'String'>;
    readonly description: Prisma.FieldRef<"BookTemplate", 'String'>;
    readonly picture: Prisma.FieldRef<"BookTemplate", 'String'>;
    readonly rating: Prisma.FieldRef<"BookTemplate", 'Float'>;
}
export type BookTemplateFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
    where: Prisma.BookTemplateWhereUniqueInput;
};
export type BookTemplateFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
    where: Prisma.BookTemplateWhereUniqueInput;
};
export type BookTemplateFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
    where?: Prisma.BookTemplateWhereInput;
    orderBy?: Prisma.BookTemplateOrderByWithRelationInput | Prisma.BookTemplateOrderByWithRelationInput[];
    cursor?: Prisma.BookTemplateWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookTemplateScalarFieldEnum | Prisma.BookTemplateScalarFieldEnum[];
};
export type BookTemplateFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
    where?: Prisma.BookTemplateWhereInput;
    orderBy?: Prisma.BookTemplateOrderByWithRelationInput | Prisma.BookTemplateOrderByWithRelationInput[];
    cursor?: Prisma.BookTemplateWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookTemplateScalarFieldEnum | Prisma.BookTemplateScalarFieldEnum[];
};
export type BookTemplateFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
    where?: Prisma.BookTemplateWhereInput;
    orderBy?: Prisma.BookTemplateOrderByWithRelationInput | Prisma.BookTemplateOrderByWithRelationInput[];
    cursor?: Prisma.BookTemplateWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookTemplateScalarFieldEnum | Prisma.BookTemplateScalarFieldEnum[];
};
export type BookTemplateCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BookTemplateCreateInput, Prisma.BookTemplateUncheckedCreateInput>;
};
export type BookTemplateCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BookTemplateCreateManyInput | Prisma.BookTemplateCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BookTemplateCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    data: Prisma.BookTemplateCreateManyInput | Prisma.BookTemplateCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BookTemplateUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BookTemplateUpdateInput, Prisma.BookTemplateUncheckedUpdateInput>;
    where: Prisma.BookTemplateWhereUniqueInput;
};
export type BookTemplateUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BookTemplateUpdateManyMutationInput, Prisma.BookTemplateUncheckedUpdateManyInput>;
    where?: Prisma.BookTemplateWhereInput;
    limit?: number;
};
export type BookTemplateUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BookTemplateUpdateManyMutationInput, Prisma.BookTemplateUncheckedUpdateManyInput>;
    where?: Prisma.BookTemplateWhereInput;
    limit?: number;
};
export type BookTemplateUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
    where: Prisma.BookTemplateWhereUniqueInput;
    create: Prisma.XOR<Prisma.BookTemplateCreateInput, Prisma.BookTemplateUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BookTemplateUpdateInput, Prisma.BookTemplateUncheckedUpdateInput>;
};
export type BookTemplateDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
    where: Prisma.BookTemplateWhereUniqueInput;
};
export type BookTemplateDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookTemplateWhereInput;
    limit?: number;
};
export type BookTemplate$genresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelect<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    include?: Prisma.GenreInclude<ExtArgs> | null;
    where?: Prisma.GenreWhereInput;
    orderBy?: Prisma.GenreOrderByWithRelationInput | Prisma.GenreOrderByWithRelationInput[];
    cursor?: Prisma.GenreWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GenreScalarFieldEnum | Prisma.GenreScalarFieldEnum[];
};
export type BookTemplateDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookTemplateSelect<ExtArgs> | null;
    omit?: Prisma.BookTemplateOmit<ExtArgs> | null;
    include?: Prisma.BookTemplateInclude<ExtArgs> | null;
};
