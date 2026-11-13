import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BookSeriesModel = runtime.Types.Result.DefaultSelection<Prisma.$BookSeriesPayload>;
export type AggregateBookSeries = {
    _count: BookSeriesCountAggregateOutputType | null;
    _min: BookSeriesMinAggregateOutputType | null;
    _max: BookSeriesMaxAggregateOutputType | null;
};
export type BookSeriesMinAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    title: string | null;
    description: string | null;
};
export type BookSeriesMaxAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    title: string | null;
    description: string | null;
};
export type BookSeriesCountAggregateOutputType = {
    id: number;
    createdAt: number;
    updatedAt: number;
    title: number;
    description: number;
    _all: number;
};
export type BookSeriesMinAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    title?: true;
    description?: true;
};
export type BookSeriesMaxAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    title?: true;
    description?: true;
};
export type BookSeriesCountAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    title?: true;
    description?: true;
    _all?: true;
};
export type BookSeriesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookSeriesWhereInput;
    orderBy?: Prisma.BookSeriesOrderByWithRelationInput | Prisma.BookSeriesOrderByWithRelationInput[];
    cursor?: Prisma.BookSeriesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BookSeriesCountAggregateInputType;
    _min?: BookSeriesMinAggregateInputType;
    _max?: BookSeriesMaxAggregateInputType;
};
export type GetBookSeriesAggregateType<T extends BookSeriesAggregateArgs> = {
    [P in keyof T & keyof AggregateBookSeries]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBookSeries[P]> : Prisma.GetScalarType<T[P], AggregateBookSeries[P]>;
};
export type BookSeriesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookSeriesWhereInput;
    orderBy?: Prisma.BookSeriesOrderByWithAggregationInput | Prisma.BookSeriesOrderByWithAggregationInput[];
    by: Prisma.BookSeriesScalarFieldEnum[] | Prisma.BookSeriesScalarFieldEnum;
    having?: Prisma.BookSeriesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BookSeriesCountAggregateInputType | true;
    _min?: BookSeriesMinAggregateInputType;
    _max?: BookSeriesMaxAggregateInputType;
};
export type BookSeriesGroupByOutputType = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    title: string;
    description: string;
    _count: BookSeriesCountAggregateOutputType | null;
    _min: BookSeriesMinAggregateOutputType | null;
    _max: BookSeriesMaxAggregateOutputType | null;
};
export type GetBookSeriesGroupByPayload<T extends BookSeriesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BookSeriesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BookSeriesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BookSeriesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BookSeriesGroupByOutputType[P]>;
}>>;
export type BookSeriesWhereInput = {
    AND?: Prisma.BookSeriesWhereInput | Prisma.BookSeriesWhereInput[];
    OR?: Prisma.BookSeriesWhereInput[];
    NOT?: Prisma.BookSeriesWhereInput | Prisma.BookSeriesWhereInput[];
    id?: Prisma.StringFilter<"BookSeries"> | string;
    createdAt?: Prisma.DateTimeFilter<"BookSeries"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BookSeries"> | Date | string;
    title?: Prisma.StringFilter<"BookSeries"> | string;
    description?: Prisma.StringFilter<"BookSeries"> | string;
    books?: Prisma.BookListRelationFilter;
};
export type BookSeriesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    books?: Prisma.BookOrderByRelationAggregateInput;
};
export type BookSeriesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    title?: string;
    AND?: Prisma.BookSeriesWhereInput | Prisma.BookSeriesWhereInput[];
    OR?: Prisma.BookSeriesWhereInput[];
    NOT?: Prisma.BookSeriesWhereInput | Prisma.BookSeriesWhereInput[];
    createdAt?: Prisma.DateTimeFilter<"BookSeries"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BookSeries"> | Date | string;
    description?: Prisma.StringFilter<"BookSeries"> | string;
    books?: Prisma.BookListRelationFilter;
}, "id" | "title">;
export type BookSeriesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    _count?: Prisma.BookSeriesCountOrderByAggregateInput;
    _max?: Prisma.BookSeriesMaxOrderByAggregateInput;
    _min?: Prisma.BookSeriesMinOrderByAggregateInput;
};
export type BookSeriesScalarWhereWithAggregatesInput = {
    AND?: Prisma.BookSeriesScalarWhereWithAggregatesInput | Prisma.BookSeriesScalarWhereWithAggregatesInput[];
    OR?: Prisma.BookSeriesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BookSeriesScalarWhereWithAggregatesInput | Prisma.BookSeriesScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"BookSeries"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"BookSeries"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"BookSeries"> | Date | string;
    title?: Prisma.StringWithAggregatesFilter<"BookSeries"> | string;
    description?: Prisma.StringWithAggregatesFilter<"BookSeries"> | string;
};
export type BookSeriesCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    description: string;
    books?: Prisma.BookCreateNestedManyWithoutBookSeriesInput;
};
export type BookSeriesUncheckedCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    description: string;
    books?: Prisma.BookUncheckedCreateNestedManyWithoutBookSeriesInput;
};
export type BookSeriesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    books?: Prisma.BookUpdateManyWithoutBookSeriesNestedInput;
};
export type BookSeriesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    books?: Prisma.BookUncheckedUpdateManyWithoutBookSeriesNestedInput;
};
export type BookSeriesCreateManyInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    description: string;
};
export type BookSeriesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type BookSeriesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type BookSeriesNullableScalarRelationFilter = {
    is?: Prisma.BookSeriesWhereInput | null;
    isNot?: Prisma.BookSeriesWhereInput | null;
};
export type BookSeriesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
};
export type BookSeriesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
};
export type BookSeriesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
};
export type BookSeriesCreateNestedOneWithoutBooksInput = {
    create?: Prisma.XOR<Prisma.BookSeriesCreateWithoutBooksInput, Prisma.BookSeriesUncheckedCreateWithoutBooksInput>;
    connectOrCreate?: Prisma.BookSeriesCreateOrConnectWithoutBooksInput;
    connect?: Prisma.BookSeriesWhereUniqueInput;
};
export type BookSeriesUpdateOneWithoutBooksNestedInput = {
    create?: Prisma.XOR<Prisma.BookSeriesCreateWithoutBooksInput, Prisma.BookSeriesUncheckedCreateWithoutBooksInput>;
    connectOrCreate?: Prisma.BookSeriesCreateOrConnectWithoutBooksInput;
    upsert?: Prisma.BookSeriesUpsertWithoutBooksInput;
    disconnect?: Prisma.BookSeriesWhereInput | boolean;
    delete?: Prisma.BookSeriesWhereInput | boolean;
    connect?: Prisma.BookSeriesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BookSeriesUpdateToOneWithWhereWithoutBooksInput, Prisma.BookSeriesUpdateWithoutBooksInput>, Prisma.BookSeriesUncheckedUpdateWithoutBooksInput>;
};
export type BookSeriesCreateWithoutBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    description: string;
};
export type BookSeriesUncheckedCreateWithoutBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    title: string;
    description: string;
};
export type BookSeriesCreateOrConnectWithoutBooksInput = {
    where: Prisma.BookSeriesWhereUniqueInput;
    create: Prisma.XOR<Prisma.BookSeriesCreateWithoutBooksInput, Prisma.BookSeriesUncheckedCreateWithoutBooksInput>;
};
export type BookSeriesUpsertWithoutBooksInput = {
    update: Prisma.XOR<Prisma.BookSeriesUpdateWithoutBooksInput, Prisma.BookSeriesUncheckedUpdateWithoutBooksInput>;
    create: Prisma.XOR<Prisma.BookSeriesCreateWithoutBooksInput, Prisma.BookSeriesUncheckedCreateWithoutBooksInput>;
    where?: Prisma.BookSeriesWhereInput;
};
export type BookSeriesUpdateToOneWithWhereWithoutBooksInput = {
    where?: Prisma.BookSeriesWhereInput;
    data: Prisma.XOR<Prisma.BookSeriesUpdateWithoutBooksInput, Prisma.BookSeriesUncheckedUpdateWithoutBooksInput>;
};
export type BookSeriesUpdateWithoutBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type BookSeriesUncheckedUpdateWithoutBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type BookSeriesCountOutputType = {
    books: number;
};
export type BookSeriesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    books?: boolean | BookSeriesCountOutputTypeCountBooksArgs;
};
export type BookSeriesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesCountOutputTypeSelect<ExtArgs> | null;
};
export type BookSeriesCountOutputTypeCountBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookWhereInput;
};
export type BookSeriesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    title?: boolean;
    description?: boolean;
    books?: boolean | Prisma.BookSeries$booksArgs<ExtArgs>;
    _count?: boolean | Prisma.BookSeriesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["bookSeries"]>;
export type BookSeriesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    title?: boolean;
    description?: boolean;
}, ExtArgs["result"]["bookSeries"]>;
export type BookSeriesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    title?: boolean;
    description?: boolean;
}, ExtArgs["result"]["bookSeries"]>;
export type BookSeriesSelectScalar = {
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    title?: boolean;
    description?: boolean;
};
export type BookSeriesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "title" | "description", ExtArgs["result"]["bookSeries"]>;
export type BookSeriesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    books?: boolean | Prisma.BookSeries$booksArgs<ExtArgs>;
    _count?: boolean | Prisma.BookSeriesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type BookSeriesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type BookSeriesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $BookSeriesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "BookSeries";
    objects: {
        books: Prisma.$BookPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string;
    }, ExtArgs["result"]["bookSeries"]>;
    composites: {};
};
export type BookSeriesGetPayload<S extends boolean | null | undefined | BookSeriesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload, S>;
export type BookSeriesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BookSeriesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BookSeriesCountAggregateInputType | true;
};
export interface BookSeriesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['BookSeries'];
        meta: {
            name: 'BookSeries';
        };
    };
    findUnique<T extends BookSeriesFindUniqueArgs>(args: Prisma.SelectSubset<T, BookSeriesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BookSeriesClient<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BookSeriesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BookSeriesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BookSeriesClient<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BookSeriesFindFirstArgs>(args?: Prisma.SelectSubset<T, BookSeriesFindFirstArgs<ExtArgs>>): Prisma.Prisma__BookSeriesClient<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BookSeriesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BookSeriesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BookSeriesClient<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BookSeriesFindManyArgs>(args?: Prisma.SelectSubset<T, BookSeriesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BookSeriesCreateArgs>(args: Prisma.SelectSubset<T, BookSeriesCreateArgs<ExtArgs>>): Prisma.Prisma__BookSeriesClient<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BookSeriesCreateManyArgs>(args?: Prisma.SelectSubset<T, BookSeriesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BookSeriesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BookSeriesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BookSeriesDeleteArgs>(args: Prisma.SelectSubset<T, BookSeriesDeleteArgs<ExtArgs>>): Prisma.Prisma__BookSeriesClient<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BookSeriesUpdateArgs>(args: Prisma.SelectSubset<T, BookSeriesUpdateArgs<ExtArgs>>): Prisma.Prisma__BookSeriesClient<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BookSeriesDeleteManyArgs>(args?: Prisma.SelectSubset<T, BookSeriesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BookSeriesUpdateManyArgs>(args: Prisma.SelectSubset<T, BookSeriesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BookSeriesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BookSeriesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BookSeriesUpsertArgs>(args: Prisma.SelectSubset<T, BookSeriesUpsertArgs<ExtArgs>>): Prisma.Prisma__BookSeriesClient<runtime.Types.Result.GetResult<Prisma.$BookSeriesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BookSeriesCountArgs>(args?: Prisma.Subset<T, BookSeriesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BookSeriesCountAggregateOutputType> : number>;
    aggregate<T extends BookSeriesAggregateArgs>(args: Prisma.Subset<T, BookSeriesAggregateArgs>): Prisma.PrismaPromise<GetBookSeriesAggregateType<T>>;
    groupBy<T extends BookSeriesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BookSeriesGroupByArgs['orderBy'];
    } : {
        orderBy?: BookSeriesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BookSeriesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBookSeriesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BookSeriesFieldRefs;
}
export interface Prisma__BookSeriesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    books<T extends Prisma.BookSeries$booksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BookSeries$booksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BookSeriesFieldRefs {
    readonly id: Prisma.FieldRef<"BookSeries", 'String'>;
    readonly createdAt: Prisma.FieldRef<"BookSeries", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"BookSeries", 'DateTime'>;
    readonly title: Prisma.FieldRef<"BookSeries", 'String'>;
    readonly description: Prisma.FieldRef<"BookSeries", 'String'>;
}
export type BookSeriesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
    where: Prisma.BookSeriesWhereUniqueInput;
};
export type BookSeriesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
    where: Prisma.BookSeriesWhereUniqueInput;
};
export type BookSeriesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
    where?: Prisma.BookSeriesWhereInput;
    orderBy?: Prisma.BookSeriesOrderByWithRelationInput | Prisma.BookSeriesOrderByWithRelationInput[];
    cursor?: Prisma.BookSeriesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookSeriesScalarFieldEnum | Prisma.BookSeriesScalarFieldEnum[];
};
export type BookSeriesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
    where?: Prisma.BookSeriesWhereInput;
    orderBy?: Prisma.BookSeriesOrderByWithRelationInput | Prisma.BookSeriesOrderByWithRelationInput[];
    cursor?: Prisma.BookSeriesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookSeriesScalarFieldEnum | Prisma.BookSeriesScalarFieldEnum[];
};
export type BookSeriesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
    where?: Prisma.BookSeriesWhereInput;
    orderBy?: Prisma.BookSeriesOrderByWithRelationInput | Prisma.BookSeriesOrderByWithRelationInput[];
    cursor?: Prisma.BookSeriesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookSeriesScalarFieldEnum | Prisma.BookSeriesScalarFieldEnum[];
};
export type BookSeriesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BookSeriesCreateInput, Prisma.BookSeriesUncheckedCreateInput>;
};
export type BookSeriesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BookSeriesCreateManyInput | Prisma.BookSeriesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BookSeriesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    data: Prisma.BookSeriesCreateManyInput | Prisma.BookSeriesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BookSeriesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BookSeriesUpdateInput, Prisma.BookSeriesUncheckedUpdateInput>;
    where: Prisma.BookSeriesWhereUniqueInput;
};
export type BookSeriesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BookSeriesUpdateManyMutationInput, Prisma.BookSeriesUncheckedUpdateManyInput>;
    where?: Prisma.BookSeriesWhereInput;
    limit?: number;
};
export type BookSeriesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BookSeriesUpdateManyMutationInput, Prisma.BookSeriesUncheckedUpdateManyInput>;
    where?: Prisma.BookSeriesWhereInput;
    limit?: number;
};
export type BookSeriesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
    where: Prisma.BookSeriesWhereUniqueInput;
    create: Prisma.XOR<Prisma.BookSeriesCreateInput, Prisma.BookSeriesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BookSeriesUpdateInput, Prisma.BookSeriesUncheckedUpdateInput>;
};
export type BookSeriesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
    where: Prisma.BookSeriesWhereUniqueInput;
};
export type BookSeriesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookSeriesWhereInput;
    limit?: number;
};
export type BookSeries$booksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSelect<ExtArgs> | null;
    omit?: Prisma.BookOmit<ExtArgs> | null;
    include?: Prisma.BookInclude<ExtArgs> | null;
    where?: Prisma.BookWhereInput;
    orderBy?: Prisma.BookOrderByWithRelationInput | Prisma.BookOrderByWithRelationInput[];
    cursor?: Prisma.BookWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookScalarFieldEnum | Prisma.BookScalarFieldEnum[];
};
export type BookSeriesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BookSeriesSelect<ExtArgs> | null;
    omit?: Prisma.BookSeriesOmit<ExtArgs> | null;
    include?: Prisma.BookSeriesInclude<ExtArgs> | null;
};
