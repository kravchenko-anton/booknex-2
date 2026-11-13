import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type GenreModel = runtime.Types.Result.DefaultSelection<Prisma.$GenrePayload>;
export type AggregateGenre = {
    _count: GenreCountAggregateOutputType | null;
    _min: GenreMinAggregateOutputType | null;
    _max: GenreMaxAggregateOutputType | null;
};
export type GenreMinAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    name: string | null;
    icon: string | null;
    emoji: string | null;
};
export type GenreMaxAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    name: string | null;
    icon: string | null;
    emoji: string | null;
};
export type GenreCountAggregateOutputType = {
    id: number;
    createdAt: number;
    updatedAt: number;
    name: number;
    icon: number;
    emoji: number;
    _all: number;
};
export type GenreMinAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    name?: true;
    icon?: true;
    emoji?: true;
};
export type GenreMaxAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    name?: true;
    icon?: true;
    emoji?: true;
};
export type GenreCountAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    name?: true;
    icon?: true;
    emoji?: true;
    _all?: true;
};
export type GenreAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GenreWhereInput;
    orderBy?: Prisma.GenreOrderByWithRelationInput | Prisma.GenreOrderByWithRelationInput[];
    cursor?: Prisma.GenreWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GenreCountAggregateInputType;
    _min?: GenreMinAggregateInputType;
    _max?: GenreMaxAggregateInputType;
};
export type GetGenreAggregateType<T extends GenreAggregateArgs> = {
    [P in keyof T & keyof AggregateGenre]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGenre[P]> : Prisma.GetScalarType<T[P], AggregateGenre[P]>;
};
export type GenreGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GenreWhereInput;
    orderBy?: Prisma.GenreOrderByWithAggregationInput | Prisma.GenreOrderByWithAggregationInput[];
    by: Prisma.GenreScalarFieldEnum[] | Prisma.GenreScalarFieldEnum;
    having?: Prisma.GenreScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GenreCountAggregateInputType | true;
    _min?: GenreMinAggregateInputType;
    _max?: GenreMaxAggregateInputType;
};
export type GenreGroupByOutputType = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    icon: string;
    emoji: string;
    _count: GenreCountAggregateOutputType | null;
    _min: GenreMinAggregateOutputType | null;
    _max: GenreMaxAggregateOutputType | null;
};
export type GetGenreGroupByPayload<T extends GenreGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GenreGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GenreGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GenreGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GenreGroupByOutputType[P]>;
}>>;
export type GenreWhereInput = {
    AND?: Prisma.GenreWhereInput | Prisma.GenreWhereInput[];
    OR?: Prisma.GenreWhereInput[];
    NOT?: Prisma.GenreWhereInput | Prisma.GenreWhereInput[];
    id?: Prisma.StringFilter<"Genre"> | string;
    createdAt?: Prisma.DateTimeFilter<"Genre"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Genre"> | Date | string;
    name?: Prisma.StringFilter<"Genre"> | string;
    icon?: Prisma.StringFilter<"Genre"> | string;
    emoji?: Prisma.StringFilter<"Genre"> | string;
    users?: Prisma.UserListRelationFilter;
    books?: Prisma.BookListRelationFilter;
    mainBooks?: Prisma.BookListRelationFilter;
    bookTemplates?: Prisma.BookTemplateListRelationFilter;
};
export type GenreOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    icon?: Prisma.SortOrder;
    emoji?: Prisma.SortOrder;
    users?: Prisma.UserOrderByRelationAggregateInput;
    books?: Prisma.BookOrderByRelationAggregateInput;
    mainBooks?: Prisma.BookOrderByRelationAggregateInput;
    bookTemplates?: Prisma.BookTemplateOrderByRelationAggregateInput;
};
export type GenreWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: string;
    AND?: Prisma.GenreWhereInput | Prisma.GenreWhereInput[];
    OR?: Prisma.GenreWhereInput[];
    NOT?: Prisma.GenreWhereInput | Prisma.GenreWhereInput[];
    createdAt?: Prisma.DateTimeFilter<"Genre"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Genre"> | Date | string;
    icon?: Prisma.StringFilter<"Genre"> | string;
    emoji?: Prisma.StringFilter<"Genre"> | string;
    users?: Prisma.UserListRelationFilter;
    books?: Prisma.BookListRelationFilter;
    mainBooks?: Prisma.BookListRelationFilter;
    bookTemplates?: Prisma.BookTemplateListRelationFilter;
}, "id" | "name">;
export type GenreOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    icon?: Prisma.SortOrder;
    emoji?: Prisma.SortOrder;
    _count?: Prisma.GenreCountOrderByAggregateInput;
    _max?: Prisma.GenreMaxOrderByAggregateInput;
    _min?: Prisma.GenreMinOrderByAggregateInput;
};
export type GenreScalarWhereWithAggregatesInput = {
    AND?: Prisma.GenreScalarWhereWithAggregatesInput | Prisma.GenreScalarWhereWithAggregatesInput[];
    OR?: Prisma.GenreScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GenreScalarWhereWithAggregatesInput | Prisma.GenreScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Genre"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Genre"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Genre"> | Date | string;
    name?: Prisma.StringWithAggregatesFilter<"Genre"> | string;
    icon?: Prisma.StringWithAggregatesFilter<"Genre"> | string;
    emoji?: Prisma.StringWithAggregatesFilter<"Genre"> | string;
};
export type GenreCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    users?: Prisma.UserCreateNestedManyWithoutSelectedGenresInput;
    books?: Prisma.BookCreateNestedManyWithoutGenresInput;
    mainBooks?: Prisma.BookCreateNestedManyWithoutMainGenreInput;
    bookTemplates?: Prisma.BookTemplateCreateNestedManyWithoutGenresInput;
};
export type GenreUncheckedCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutSelectedGenresInput;
    books?: Prisma.BookUncheckedCreateNestedManyWithoutGenresInput;
    mainBooks?: Prisma.BookUncheckedCreateNestedManyWithoutMainGenreInput;
    bookTemplates?: Prisma.BookTemplateUncheckedCreateNestedManyWithoutGenresInput;
};
export type GenreUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutSelectedGenresNestedInput;
    books?: Prisma.BookUpdateManyWithoutGenresNestedInput;
    mainBooks?: Prisma.BookUpdateManyWithoutMainGenreNestedInput;
    bookTemplates?: Prisma.BookTemplateUpdateManyWithoutGenresNestedInput;
};
export type GenreUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutSelectedGenresNestedInput;
    books?: Prisma.BookUncheckedUpdateManyWithoutGenresNestedInput;
    mainBooks?: Prisma.BookUncheckedUpdateManyWithoutMainGenreNestedInput;
    bookTemplates?: Prisma.BookTemplateUncheckedUpdateManyWithoutGenresNestedInput;
};
export type GenreCreateManyInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
};
export type GenreUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GenreUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GenreCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    icon?: Prisma.SortOrder;
    emoji?: Prisma.SortOrder;
};
export type GenreMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    icon?: Prisma.SortOrder;
    emoji?: Prisma.SortOrder;
};
export type GenreMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    icon?: Prisma.SortOrder;
    emoji?: Prisma.SortOrder;
};
export type GenreScalarRelationFilter = {
    is?: Prisma.GenreWhereInput;
    isNot?: Prisma.GenreWhereInput;
};
export type GenreListRelationFilter = {
    every?: Prisma.GenreWhereInput;
    some?: Prisma.GenreWhereInput;
    none?: Prisma.GenreWhereInput;
};
export type GenreOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type GenreCreateNestedOneWithoutMainBooksInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutMainBooksInput, Prisma.GenreUncheckedCreateWithoutMainBooksInput>;
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutMainBooksInput;
    connect?: Prisma.GenreWhereUniqueInput;
};
export type GenreCreateNestedManyWithoutBooksInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutBooksInput, Prisma.GenreUncheckedCreateWithoutBooksInput> | Prisma.GenreCreateWithoutBooksInput[] | Prisma.GenreUncheckedCreateWithoutBooksInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutBooksInput | Prisma.GenreCreateOrConnectWithoutBooksInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
};
export type GenreUncheckedCreateNestedManyWithoutBooksInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutBooksInput, Prisma.GenreUncheckedCreateWithoutBooksInput> | Prisma.GenreCreateWithoutBooksInput[] | Prisma.GenreUncheckedCreateWithoutBooksInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutBooksInput | Prisma.GenreCreateOrConnectWithoutBooksInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
};
export type GenreUpdateOneRequiredWithoutMainBooksNestedInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutMainBooksInput, Prisma.GenreUncheckedCreateWithoutMainBooksInput>;
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutMainBooksInput;
    upsert?: Prisma.GenreUpsertWithoutMainBooksInput;
    connect?: Prisma.GenreWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GenreUpdateToOneWithWhereWithoutMainBooksInput, Prisma.GenreUpdateWithoutMainBooksInput>, Prisma.GenreUncheckedUpdateWithoutMainBooksInput>;
};
export type GenreUpdateManyWithoutBooksNestedInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutBooksInput, Prisma.GenreUncheckedCreateWithoutBooksInput> | Prisma.GenreCreateWithoutBooksInput[] | Prisma.GenreUncheckedCreateWithoutBooksInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutBooksInput | Prisma.GenreCreateOrConnectWithoutBooksInput[];
    upsert?: Prisma.GenreUpsertWithWhereUniqueWithoutBooksInput | Prisma.GenreUpsertWithWhereUniqueWithoutBooksInput[];
    set?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    disconnect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    delete?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    update?: Prisma.GenreUpdateWithWhereUniqueWithoutBooksInput | Prisma.GenreUpdateWithWhereUniqueWithoutBooksInput[];
    updateMany?: Prisma.GenreUpdateManyWithWhereWithoutBooksInput | Prisma.GenreUpdateManyWithWhereWithoutBooksInput[];
    deleteMany?: Prisma.GenreScalarWhereInput | Prisma.GenreScalarWhereInput[];
};
export type GenreUncheckedUpdateManyWithoutBooksNestedInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutBooksInput, Prisma.GenreUncheckedCreateWithoutBooksInput> | Prisma.GenreCreateWithoutBooksInput[] | Prisma.GenreUncheckedCreateWithoutBooksInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutBooksInput | Prisma.GenreCreateOrConnectWithoutBooksInput[];
    upsert?: Prisma.GenreUpsertWithWhereUniqueWithoutBooksInput | Prisma.GenreUpsertWithWhereUniqueWithoutBooksInput[];
    set?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    disconnect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    delete?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    update?: Prisma.GenreUpdateWithWhereUniqueWithoutBooksInput | Prisma.GenreUpdateWithWhereUniqueWithoutBooksInput[];
    updateMany?: Prisma.GenreUpdateManyWithWhereWithoutBooksInput | Prisma.GenreUpdateManyWithWhereWithoutBooksInput[];
    deleteMany?: Prisma.GenreScalarWhereInput | Prisma.GenreScalarWhereInput[];
};
export type GenreCreateNestedManyWithoutBookTemplatesInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutBookTemplatesInput, Prisma.GenreUncheckedCreateWithoutBookTemplatesInput> | Prisma.GenreCreateWithoutBookTemplatesInput[] | Prisma.GenreUncheckedCreateWithoutBookTemplatesInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutBookTemplatesInput | Prisma.GenreCreateOrConnectWithoutBookTemplatesInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
};
export type GenreUncheckedCreateNestedManyWithoutBookTemplatesInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutBookTemplatesInput, Prisma.GenreUncheckedCreateWithoutBookTemplatesInput> | Prisma.GenreCreateWithoutBookTemplatesInput[] | Prisma.GenreUncheckedCreateWithoutBookTemplatesInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutBookTemplatesInput | Prisma.GenreCreateOrConnectWithoutBookTemplatesInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
};
export type GenreUpdateManyWithoutBookTemplatesNestedInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutBookTemplatesInput, Prisma.GenreUncheckedCreateWithoutBookTemplatesInput> | Prisma.GenreCreateWithoutBookTemplatesInput[] | Prisma.GenreUncheckedCreateWithoutBookTemplatesInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutBookTemplatesInput | Prisma.GenreCreateOrConnectWithoutBookTemplatesInput[];
    upsert?: Prisma.GenreUpsertWithWhereUniqueWithoutBookTemplatesInput | Prisma.GenreUpsertWithWhereUniqueWithoutBookTemplatesInput[];
    set?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    disconnect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    delete?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    update?: Prisma.GenreUpdateWithWhereUniqueWithoutBookTemplatesInput | Prisma.GenreUpdateWithWhereUniqueWithoutBookTemplatesInput[];
    updateMany?: Prisma.GenreUpdateManyWithWhereWithoutBookTemplatesInput | Prisma.GenreUpdateManyWithWhereWithoutBookTemplatesInput[];
    deleteMany?: Prisma.GenreScalarWhereInput | Prisma.GenreScalarWhereInput[];
};
export type GenreUncheckedUpdateManyWithoutBookTemplatesNestedInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutBookTemplatesInput, Prisma.GenreUncheckedCreateWithoutBookTemplatesInput> | Prisma.GenreCreateWithoutBookTemplatesInput[] | Prisma.GenreUncheckedCreateWithoutBookTemplatesInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutBookTemplatesInput | Prisma.GenreCreateOrConnectWithoutBookTemplatesInput[];
    upsert?: Prisma.GenreUpsertWithWhereUniqueWithoutBookTemplatesInput | Prisma.GenreUpsertWithWhereUniqueWithoutBookTemplatesInput[];
    set?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    disconnect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    delete?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    update?: Prisma.GenreUpdateWithWhereUniqueWithoutBookTemplatesInput | Prisma.GenreUpdateWithWhereUniqueWithoutBookTemplatesInput[];
    updateMany?: Prisma.GenreUpdateManyWithWhereWithoutBookTemplatesInput | Prisma.GenreUpdateManyWithWhereWithoutBookTemplatesInput[];
    deleteMany?: Prisma.GenreScalarWhereInput | Prisma.GenreScalarWhereInput[];
};
export type GenreCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutUsersInput, Prisma.GenreUncheckedCreateWithoutUsersInput> | Prisma.GenreCreateWithoutUsersInput[] | Prisma.GenreUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutUsersInput | Prisma.GenreCreateOrConnectWithoutUsersInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
};
export type GenreUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutUsersInput, Prisma.GenreUncheckedCreateWithoutUsersInput> | Prisma.GenreCreateWithoutUsersInput[] | Prisma.GenreUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutUsersInput | Prisma.GenreCreateOrConnectWithoutUsersInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
};
export type GenreUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutUsersInput, Prisma.GenreUncheckedCreateWithoutUsersInput> | Prisma.GenreCreateWithoutUsersInput[] | Prisma.GenreUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutUsersInput | Prisma.GenreCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.GenreUpsertWithWhereUniqueWithoutUsersInput | Prisma.GenreUpsertWithWhereUniqueWithoutUsersInput[];
    set?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    disconnect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    delete?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    update?: Prisma.GenreUpdateWithWhereUniqueWithoutUsersInput | Prisma.GenreUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.GenreUpdateManyWithWhereWithoutUsersInput | Prisma.GenreUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.GenreScalarWhereInput | Prisma.GenreScalarWhereInput[];
};
export type GenreUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.GenreCreateWithoutUsersInput, Prisma.GenreUncheckedCreateWithoutUsersInput> | Prisma.GenreCreateWithoutUsersInput[] | Prisma.GenreUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.GenreCreateOrConnectWithoutUsersInput | Prisma.GenreCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.GenreUpsertWithWhereUniqueWithoutUsersInput | Prisma.GenreUpsertWithWhereUniqueWithoutUsersInput[];
    set?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    disconnect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    delete?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    connect?: Prisma.GenreWhereUniqueInput | Prisma.GenreWhereUniqueInput[];
    update?: Prisma.GenreUpdateWithWhereUniqueWithoutUsersInput | Prisma.GenreUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.GenreUpdateManyWithWhereWithoutUsersInput | Prisma.GenreUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.GenreScalarWhereInput | Prisma.GenreScalarWhereInput[];
};
export type GenreCreateWithoutMainBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    users?: Prisma.UserCreateNestedManyWithoutSelectedGenresInput;
    books?: Prisma.BookCreateNestedManyWithoutGenresInput;
    bookTemplates?: Prisma.BookTemplateCreateNestedManyWithoutGenresInput;
};
export type GenreUncheckedCreateWithoutMainBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutSelectedGenresInput;
    books?: Prisma.BookUncheckedCreateNestedManyWithoutGenresInput;
    bookTemplates?: Prisma.BookTemplateUncheckedCreateNestedManyWithoutGenresInput;
};
export type GenreCreateOrConnectWithoutMainBooksInput = {
    where: Prisma.GenreWhereUniqueInput;
    create: Prisma.XOR<Prisma.GenreCreateWithoutMainBooksInput, Prisma.GenreUncheckedCreateWithoutMainBooksInput>;
};
export type GenreCreateWithoutBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    users?: Prisma.UserCreateNestedManyWithoutSelectedGenresInput;
    mainBooks?: Prisma.BookCreateNestedManyWithoutMainGenreInput;
    bookTemplates?: Prisma.BookTemplateCreateNestedManyWithoutGenresInput;
};
export type GenreUncheckedCreateWithoutBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutSelectedGenresInput;
    mainBooks?: Prisma.BookUncheckedCreateNestedManyWithoutMainGenreInput;
    bookTemplates?: Prisma.BookTemplateUncheckedCreateNestedManyWithoutGenresInput;
};
export type GenreCreateOrConnectWithoutBooksInput = {
    where: Prisma.GenreWhereUniqueInput;
    create: Prisma.XOR<Prisma.GenreCreateWithoutBooksInput, Prisma.GenreUncheckedCreateWithoutBooksInput>;
};
export type GenreUpsertWithoutMainBooksInput = {
    update: Prisma.XOR<Prisma.GenreUpdateWithoutMainBooksInput, Prisma.GenreUncheckedUpdateWithoutMainBooksInput>;
    create: Prisma.XOR<Prisma.GenreCreateWithoutMainBooksInput, Prisma.GenreUncheckedCreateWithoutMainBooksInput>;
    where?: Prisma.GenreWhereInput;
};
export type GenreUpdateToOneWithWhereWithoutMainBooksInput = {
    where?: Prisma.GenreWhereInput;
    data: Prisma.XOR<Prisma.GenreUpdateWithoutMainBooksInput, Prisma.GenreUncheckedUpdateWithoutMainBooksInput>;
};
export type GenreUpdateWithoutMainBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutSelectedGenresNestedInput;
    books?: Prisma.BookUpdateManyWithoutGenresNestedInput;
    bookTemplates?: Prisma.BookTemplateUpdateManyWithoutGenresNestedInput;
};
export type GenreUncheckedUpdateWithoutMainBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutSelectedGenresNestedInput;
    books?: Prisma.BookUncheckedUpdateManyWithoutGenresNestedInput;
    bookTemplates?: Prisma.BookTemplateUncheckedUpdateManyWithoutGenresNestedInput;
};
export type GenreUpsertWithWhereUniqueWithoutBooksInput = {
    where: Prisma.GenreWhereUniqueInput;
    update: Prisma.XOR<Prisma.GenreUpdateWithoutBooksInput, Prisma.GenreUncheckedUpdateWithoutBooksInput>;
    create: Prisma.XOR<Prisma.GenreCreateWithoutBooksInput, Prisma.GenreUncheckedCreateWithoutBooksInput>;
};
export type GenreUpdateWithWhereUniqueWithoutBooksInput = {
    where: Prisma.GenreWhereUniqueInput;
    data: Prisma.XOR<Prisma.GenreUpdateWithoutBooksInput, Prisma.GenreUncheckedUpdateWithoutBooksInput>;
};
export type GenreUpdateManyWithWhereWithoutBooksInput = {
    where: Prisma.GenreScalarWhereInput;
    data: Prisma.XOR<Prisma.GenreUpdateManyMutationInput, Prisma.GenreUncheckedUpdateManyWithoutBooksInput>;
};
export type GenreScalarWhereInput = {
    AND?: Prisma.GenreScalarWhereInput | Prisma.GenreScalarWhereInput[];
    OR?: Prisma.GenreScalarWhereInput[];
    NOT?: Prisma.GenreScalarWhereInput | Prisma.GenreScalarWhereInput[];
    id?: Prisma.StringFilter<"Genre"> | string;
    createdAt?: Prisma.DateTimeFilter<"Genre"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Genre"> | Date | string;
    name?: Prisma.StringFilter<"Genre"> | string;
    icon?: Prisma.StringFilter<"Genre"> | string;
    emoji?: Prisma.StringFilter<"Genre"> | string;
};
export type GenreCreateWithoutBookTemplatesInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    users?: Prisma.UserCreateNestedManyWithoutSelectedGenresInput;
    books?: Prisma.BookCreateNestedManyWithoutGenresInput;
    mainBooks?: Prisma.BookCreateNestedManyWithoutMainGenreInput;
};
export type GenreUncheckedCreateWithoutBookTemplatesInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutSelectedGenresInput;
    books?: Prisma.BookUncheckedCreateNestedManyWithoutGenresInput;
    mainBooks?: Prisma.BookUncheckedCreateNestedManyWithoutMainGenreInput;
};
export type GenreCreateOrConnectWithoutBookTemplatesInput = {
    where: Prisma.GenreWhereUniqueInput;
    create: Prisma.XOR<Prisma.GenreCreateWithoutBookTemplatesInput, Prisma.GenreUncheckedCreateWithoutBookTemplatesInput>;
};
export type GenreUpsertWithWhereUniqueWithoutBookTemplatesInput = {
    where: Prisma.GenreWhereUniqueInput;
    update: Prisma.XOR<Prisma.GenreUpdateWithoutBookTemplatesInput, Prisma.GenreUncheckedUpdateWithoutBookTemplatesInput>;
    create: Prisma.XOR<Prisma.GenreCreateWithoutBookTemplatesInput, Prisma.GenreUncheckedCreateWithoutBookTemplatesInput>;
};
export type GenreUpdateWithWhereUniqueWithoutBookTemplatesInput = {
    where: Prisma.GenreWhereUniqueInput;
    data: Prisma.XOR<Prisma.GenreUpdateWithoutBookTemplatesInput, Prisma.GenreUncheckedUpdateWithoutBookTemplatesInput>;
};
export type GenreUpdateManyWithWhereWithoutBookTemplatesInput = {
    where: Prisma.GenreScalarWhereInput;
    data: Prisma.XOR<Prisma.GenreUpdateManyMutationInput, Prisma.GenreUncheckedUpdateManyWithoutBookTemplatesInput>;
};
export type GenreCreateWithoutUsersInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    books?: Prisma.BookCreateNestedManyWithoutGenresInput;
    mainBooks?: Prisma.BookCreateNestedManyWithoutMainGenreInput;
    bookTemplates?: Prisma.BookTemplateCreateNestedManyWithoutGenresInput;
};
export type GenreUncheckedCreateWithoutUsersInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    name: string;
    icon?: string;
    emoji?: string;
    books?: Prisma.BookUncheckedCreateNestedManyWithoutGenresInput;
    mainBooks?: Prisma.BookUncheckedCreateNestedManyWithoutMainGenreInput;
    bookTemplates?: Prisma.BookTemplateUncheckedCreateNestedManyWithoutGenresInput;
};
export type GenreCreateOrConnectWithoutUsersInput = {
    where: Prisma.GenreWhereUniqueInput;
    create: Prisma.XOR<Prisma.GenreCreateWithoutUsersInput, Prisma.GenreUncheckedCreateWithoutUsersInput>;
};
export type GenreUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.GenreWhereUniqueInput;
    update: Prisma.XOR<Prisma.GenreUpdateWithoutUsersInput, Prisma.GenreUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.GenreCreateWithoutUsersInput, Prisma.GenreUncheckedCreateWithoutUsersInput>;
};
export type GenreUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.GenreWhereUniqueInput;
    data: Prisma.XOR<Prisma.GenreUpdateWithoutUsersInput, Prisma.GenreUncheckedUpdateWithoutUsersInput>;
};
export type GenreUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.GenreScalarWhereInput;
    data: Prisma.XOR<Prisma.GenreUpdateManyMutationInput, Prisma.GenreUncheckedUpdateManyWithoutUsersInput>;
};
export type GenreUpdateWithoutBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutSelectedGenresNestedInput;
    mainBooks?: Prisma.BookUpdateManyWithoutMainGenreNestedInput;
    bookTemplates?: Prisma.BookTemplateUpdateManyWithoutGenresNestedInput;
};
export type GenreUncheckedUpdateWithoutBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutSelectedGenresNestedInput;
    mainBooks?: Prisma.BookUncheckedUpdateManyWithoutMainGenreNestedInput;
    bookTemplates?: Prisma.BookTemplateUncheckedUpdateManyWithoutGenresNestedInput;
};
export type GenreUncheckedUpdateManyWithoutBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GenreUpdateWithoutBookTemplatesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutSelectedGenresNestedInput;
    books?: Prisma.BookUpdateManyWithoutGenresNestedInput;
    mainBooks?: Prisma.BookUpdateManyWithoutMainGenreNestedInput;
};
export type GenreUncheckedUpdateWithoutBookTemplatesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutSelectedGenresNestedInput;
    books?: Prisma.BookUncheckedUpdateManyWithoutGenresNestedInput;
    mainBooks?: Prisma.BookUncheckedUpdateManyWithoutMainGenreNestedInput;
};
export type GenreUncheckedUpdateManyWithoutBookTemplatesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GenreUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    books?: Prisma.BookUpdateManyWithoutGenresNestedInput;
    mainBooks?: Prisma.BookUpdateManyWithoutMainGenreNestedInput;
    bookTemplates?: Prisma.BookTemplateUpdateManyWithoutGenresNestedInput;
};
export type GenreUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
    books?: Prisma.BookUncheckedUpdateManyWithoutGenresNestedInput;
    mainBooks?: Prisma.BookUncheckedUpdateManyWithoutMainGenreNestedInput;
    bookTemplates?: Prisma.BookTemplateUncheckedUpdateManyWithoutGenresNestedInput;
};
export type GenreUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    icon?: Prisma.StringFieldUpdateOperationsInput | string;
    emoji?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GenreCountOutputType = {
    users: number;
    books: number;
    mainBooks: number;
    bookTemplates: number;
};
export type GenreCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | GenreCountOutputTypeCountUsersArgs;
    books?: boolean | GenreCountOutputTypeCountBooksArgs;
    mainBooks?: boolean | GenreCountOutputTypeCountMainBooksArgs;
    bookTemplates?: boolean | GenreCountOutputTypeCountBookTemplatesArgs;
};
export type GenreCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreCountOutputTypeSelect<ExtArgs> | null;
};
export type GenreCountOutputTypeCountUsersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
};
export type GenreCountOutputTypeCountBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookWhereInput;
};
export type GenreCountOutputTypeCountMainBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookWhereInput;
};
export type GenreCountOutputTypeCountBookTemplatesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookTemplateWhereInput;
};
export type GenreSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    name?: boolean;
    icon?: boolean;
    emoji?: boolean;
    users?: boolean | Prisma.Genre$usersArgs<ExtArgs>;
    books?: boolean | Prisma.Genre$booksArgs<ExtArgs>;
    mainBooks?: boolean | Prisma.Genre$mainBooksArgs<ExtArgs>;
    bookTemplates?: boolean | Prisma.Genre$bookTemplatesArgs<ExtArgs>;
    _count?: boolean | Prisma.GenreCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["genre"]>;
export type GenreSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    name?: boolean;
    icon?: boolean;
    emoji?: boolean;
}, ExtArgs["result"]["genre"]>;
export type GenreSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    name?: boolean;
    icon?: boolean;
    emoji?: boolean;
}, ExtArgs["result"]["genre"]>;
export type GenreSelectScalar = {
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    name?: boolean;
    icon?: boolean;
    emoji?: boolean;
};
export type GenreOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "name" | "icon" | "emoji", ExtArgs["result"]["genre"]>;
export type GenreInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.Genre$usersArgs<ExtArgs>;
    books?: boolean | Prisma.Genre$booksArgs<ExtArgs>;
    mainBooks?: boolean | Prisma.Genre$mainBooksArgs<ExtArgs>;
    bookTemplates?: boolean | Prisma.Genre$bookTemplatesArgs<ExtArgs>;
    _count?: boolean | Prisma.GenreCountOutputTypeDefaultArgs<ExtArgs>;
};
export type GenreIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type GenreIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $GenrePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Genre";
    objects: {
        users: Prisma.$UserPayload<ExtArgs>[];
        books: Prisma.$BookPayload<ExtArgs>[];
        mainBooks: Prisma.$BookPayload<ExtArgs>[];
        bookTemplates: Prisma.$BookTemplatePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        icon: string;
        emoji: string;
    }, ExtArgs["result"]["genre"]>;
    composites: {};
};
export type GenreGetPayload<S extends boolean | null | undefined | GenreDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GenrePayload, S>;
export type GenreCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GenreFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GenreCountAggregateInputType | true;
};
export interface GenreDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Genre'];
        meta: {
            name: 'Genre';
        };
    };
    findUnique<T extends GenreFindUniqueArgs>(args: Prisma.SelectSubset<T, GenreFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GenreClient<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GenreFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GenreFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GenreClient<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GenreFindFirstArgs>(args?: Prisma.SelectSubset<T, GenreFindFirstArgs<ExtArgs>>): Prisma.Prisma__GenreClient<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GenreFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GenreFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GenreClient<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GenreFindManyArgs>(args?: Prisma.SelectSubset<T, GenreFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GenreCreateArgs>(args: Prisma.SelectSubset<T, GenreCreateArgs<ExtArgs>>): Prisma.Prisma__GenreClient<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GenreCreateManyArgs>(args?: Prisma.SelectSubset<T, GenreCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GenreCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GenreCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GenreDeleteArgs>(args: Prisma.SelectSubset<T, GenreDeleteArgs<ExtArgs>>): Prisma.Prisma__GenreClient<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GenreUpdateArgs>(args: Prisma.SelectSubset<T, GenreUpdateArgs<ExtArgs>>): Prisma.Prisma__GenreClient<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GenreDeleteManyArgs>(args?: Prisma.SelectSubset<T, GenreDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GenreUpdateManyArgs>(args: Prisma.SelectSubset<T, GenreUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GenreUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GenreUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GenreUpsertArgs>(args: Prisma.SelectSubset<T, GenreUpsertArgs<ExtArgs>>): Prisma.Prisma__GenreClient<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GenreCountArgs>(args?: Prisma.Subset<T, GenreCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GenreCountAggregateOutputType> : number>;
    aggregate<T extends GenreAggregateArgs>(args: Prisma.Subset<T, GenreAggregateArgs>): Prisma.PrismaPromise<GetGenreAggregateType<T>>;
    groupBy<T extends GenreGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GenreGroupByArgs['orderBy'];
    } : {
        orderBy?: GenreGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GenreGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGenreGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GenreFieldRefs;
}
export interface Prisma__GenreClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.Genre$usersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Genre$usersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    books<T extends Prisma.Genre$booksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Genre$booksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    mainBooks<T extends Prisma.Genre$mainBooksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Genre$mainBooksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    bookTemplates<T extends Prisma.Genre$bookTemplatesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Genre$bookTemplatesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookTemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GenreFieldRefs {
    readonly id: Prisma.FieldRef<"Genre", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Genre", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Genre", 'DateTime'>;
    readonly name: Prisma.FieldRef<"Genre", 'String'>;
    readonly icon: Prisma.FieldRef<"Genre", 'String'>;
    readonly emoji: Prisma.FieldRef<"Genre", 'String'>;
}
export type GenreFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelect<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    include?: Prisma.GenreInclude<ExtArgs> | null;
    where: Prisma.GenreWhereUniqueInput;
};
export type GenreFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelect<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    include?: Prisma.GenreInclude<ExtArgs> | null;
    where: Prisma.GenreWhereUniqueInput;
};
export type GenreFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GenreFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GenreFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GenreCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelect<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    include?: Prisma.GenreInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GenreCreateInput, Prisma.GenreUncheckedCreateInput>;
};
export type GenreCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GenreCreateManyInput | Prisma.GenreCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GenreCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    data: Prisma.GenreCreateManyInput | Prisma.GenreCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GenreUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelect<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    include?: Prisma.GenreInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GenreUpdateInput, Prisma.GenreUncheckedUpdateInput>;
    where: Prisma.GenreWhereUniqueInput;
};
export type GenreUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GenreUpdateManyMutationInput, Prisma.GenreUncheckedUpdateManyInput>;
    where?: Prisma.GenreWhereInput;
    limit?: number;
};
export type GenreUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GenreUpdateManyMutationInput, Prisma.GenreUncheckedUpdateManyInput>;
    where?: Prisma.GenreWhereInput;
    limit?: number;
};
export type GenreUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelect<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    include?: Prisma.GenreInclude<ExtArgs> | null;
    where: Prisma.GenreWhereUniqueInput;
    create: Prisma.XOR<Prisma.GenreCreateInput, Prisma.GenreUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GenreUpdateInput, Prisma.GenreUncheckedUpdateInput>;
};
export type GenreDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelect<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    include?: Prisma.GenreInclude<ExtArgs> | null;
    where: Prisma.GenreWhereUniqueInput;
};
export type GenreDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GenreWhereInput;
    limit?: number;
};
export type Genre$usersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type Genre$booksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Genre$mainBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Genre$bookTemplatesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GenreDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GenreSelect<ExtArgs> | null;
    omit?: Prisma.GenreOmit<ExtArgs> | null;
    include?: Prisma.GenreInclude<ExtArgs> | null;
};
