import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ImpressionModel = runtime.Types.Result.DefaultSelection<Prisma.$ImpressionPayload>;
export type AggregateImpression = {
    _count: ImpressionCountAggregateOutputType | null;
    _avg: ImpressionAvgAggregateOutputType | null;
    _sum: ImpressionSumAggregateOutputType | null;
    _min: ImpressionMinAggregateOutputType | null;
    _max: ImpressionMaxAggregateOutputType | null;
};
export type ImpressionAvgAggregateOutputType = {
    rating: number | null;
};
export type ImpressionSumAggregateOutputType = {
    rating: number | null;
};
export type ImpressionMinAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    rating: number | null;
    comment: string | null;
    userId: string | null;
    bookId: string | null;
};
export type ImpressionMaxAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    rating: number | null;
    comment: string | null;
    userId: string | null;
    bookId: string | null;
};
export type ImpressionCountAggregateOutputType = {
    id: number;
    createdAt: number;
    updatedAt: number;
    rating: number;
    tags: number;
    comment: number;
    userId: number;
    bookId: number;
    _all: number;
};
export type ImpressionAvgAggregateInputType = {
    rating?: true;
};
export type ImpressionSumAggregateInputType = {
    rating?: true;
};
export type ImpressionMinAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    rating?: true;
    comment?: true;
    userId?: true;
    bookId?: true;
};
export type ImpressionMaxAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    rating?: true;
    comment?: true;
    userId?: true;
    bookId?: true;
};
export type ImpressionCountAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    rating?: true;
    tags?: true;
    comment?: true;
    userId?: true;
    bookId?: true;
    _all?: true;
};
export type ImpressionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImpressionWhereInput;
    orderBy?: Prisma.ImpressionOrderByWithRelationInput | Prisma.ImpressionOrderByWithRelationInput[];
    cursor?: Prisma.ImpressionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ImpressionCountAggregateInputType;
    _avg?: ImpressionAvgAggregateInputType;
    _sum?: ImpressionSumAggregateInputType;
    _min?: ImpressionMinAggregateInputType;
    _max?: ImpressionMaxAggregateInputType;
};
export type GetImpressionAggregateType<T extends ImpressionAggregateArgs> = {
    [P in keyof T & keyof AggregateImpression]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateImpression[P]> : Prisma.GetScalarType<T[P], AggregateImpression[P]>;
};
export type ImpressionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImpressionWhereInput;
    orderBy?: Prisma.ImpressionOrderByWithAggregationInput | Prisma.ImpressionOrderByWithAggregationInput[];
    by: Prisma.ImpressionScalarFieldEnum[] | Prisma.ImpressionScalarFieldEnum;
    having?: Prisma.ImpressionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ImpressionCountAggregateInputType | true;
    _avg?: ImpressionAvgAggregateInputType;
    _sum?: ImpressionSumAggregateInputType;
    _min?: ImpressionMinAggregateInputType;
    _max?: ImpressionMaxAggregateInputType;
};
export type ImpressionGroupByOutputType = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    rating: number;
    tags: string[];
    comment: string | null;
    userId: string;
    bookId: string;
    _count: ImpressionCountAggregateOutputType | null;
    _avg: ImpressionAvgAggregateOutputType | null;
    _sum: ImpressionSumAggregateOutputType | null;
    _min: ImpressionMinAggregateOutputType | null;
    _max: ImpressionMaxAggregateOutputType | null;
};
export type GetImpressionGroupByPayload<T extends ImpressionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ImpressionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ImpressionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ImpressionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ImpressionGroupByOutputType[P]>;
}>>;
export type ImpressionWhereInput = {
    AND?: Prisma.ImpressionWhereInput | Prisma.ImpressionWhereInput[];
    OR?: Prisma.ImpressionWhereInput[];
    NOT?: Prisma.ImpressionWhereInput | Prisma.ImpressionWhereInput[];
    id?: Prisma.StringFilter<"Impression"> | string;
    createdAt?: Prisma.DateTimeFilter<"Impression"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Impression"> | Date | string;
    rating?: Prisma.IntFilter<"Impression"> | number;
    tags?: Prisma.StringNullableListFilter<"Impression">;
    comment?: Prisma.StringNullableFilter<"Impression"> | string | null;
    userId?: Prisma.StringFilter<"Impression"> | string;
    bookId?: Prisma.StringFilter<"Impression"> | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
};
export type ImpressionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
    tags?: Prisma.SortOrder;
    comment?: Prisma.SortOrderInput | Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    book?: Prisma.BookOrderByWithRelationInput;
};
export type ImpressionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId_bookId?: Prisma.ImpressionUserIdBookIdCompoundUniqueInput;
    AND?: Prisma.ImpressionWhereInput | Prisma.ImpressionWhereInput[];
    OR?: Prisma.ImpressionWhereInput[];
    NOT?: Prisma.ImpressionWhereInput | Prisma.ImpressionWhereInput[];
    createdAt?: Prisma.DateTimeFilter<"Impression"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Impression"> | Date | string;
    rating?: Prisma.IntFilter<"Impression"> | number;
    tags?: Prisma.StringNullableListFilter<"Impression">;
    comment?: Prisma.StringNullableFilter<"Impression"> | string | null;
    userId?: Prisma.StringFilter<"Impression"> | string;
    bookId?: Prisma.StringFilter<"Impression"> | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
}, "id" | "userId_bookId">;
export type ImpressionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
    tags?: Prisma.SortOrder;
    comment?: Prisma.SortOrderInput | Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    _count?: Prisma.ImpressionCountOrderByAggregateInput;
    _avg?: Prisma.ImpressionAvgOrderByAggregateInput;
    _max?: Prisma.ImpressionMaxOrderByAggregateInput;
    _min?: Prisma.ImpressionMinOrderByAggregateInput;
    _sum?: Prisma.ImpressionSumOrderByAggregateInput;
};
export type ImpressionScalarWhereWithAggregatesInput = {
    AND?: Prisma.ImpressionScalarWhereWithAggregatesInput | Prisma.ImpressionScalarWhereWithAggregatesInput[];
    OR?: Prisma.ImpressionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ImpressionScalarWhereWithAggregatesInput | Prisma.ImpressionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Impression"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Impression"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Impression"> | Date | string;
    rating?: Prisma.IntWithAggregatesFilter<"Impression"> | number;
    tags?: Prisma.StringNullableListFilter<"Impression">;
    comment?: Prisma.StringNullableWithAggregatesFilter<"Impression"> | string | null;
    userId?: Prisma.StringWithAggregatesFilter<"Impression"> | string;
    bookId?: Prisma.StringWithAggregatesFilter<"Impression"> | string;
};
export type ImpressionCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rating: number;
    tags?: Prisma.ImpressionCreatetagsInput | string[];
    comment?: string | null;
    user: Prisma.UserCreateNestedOneWithoutImpressionsInput;
    book: Prisma.BookCreateNestedOneWithoutImpressionsInput;
};
export type ImpressionUncheckedCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rating: number;
    tags?: Prisma.ImpressionCreatetagsInput | string[];
    comment?: string | null;
    userId: string;
    bookId: string;
};
export type ImpressionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutImpressionsNestedInput;
    book?: Prisma.BookUpdateOneRequiredWithoutImpressionsNestedInput;
};
export type ImpressionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ImpressionCreateManyInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rating: number;
    tags?: Prisma.ImpressionCreatetagsInput | string[];
    comment?: string | null;
    userId: string;
    bookId: string;
};
export type ImpressionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ImpressionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ImpressionListRelationFilter = {
    every?: Prisma.ImpressionWhereInput;
    some?: Prisma.ImpressionWhereInput;
    none?: Prisma.ImpressionWhereInput;
};
export type ImpressionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    has?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    hasEvery?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    hasSome?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    isEmpty?: boolean;
};
export type ImpressionUserIdBookIdCompoundUniqueInput = {
    userId: string;
    bookId: string;
};
export type ImpressionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
    tags?: Prisma.SortOrder;
    comment?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
};
export type ImpressionAvgOrderByAggregateInput = {
    rating?: Prisma.SortOrder;
};
export type ImpressionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
    comment?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
};
export type ImpressionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
    comment?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
};
export type ImpressionSumOrderByAggregateInput = {
    rating?: Prisma.SortOrder;
};
export type ImpressionCreateNestedManyWithoutBookInput = {
    create?: Prisma.XOR<Prisma.ImpressionCreateWithoutBookInput, Prisma.ImpressionUncheckedCreateWithoutBookInput> | Prisma.ImpressionCreateWithoutBookInput[] | Prisma.ImpressionUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ImpressionCreateOrConnectWithoutBookInput | Prisma.ImpressionCreateOrConnectWithoutBookInput[];
    createMany?: Prisma.ImpressionCreateManyBookInputEnvelope;
    connect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
};
export type ImpressionUncheckedCreateNestedManyWithoutBookInput = {
    create?: Prisma.XOR<Prisma.ImpressionCreateWithoutBookInput, Prisma.ImpressionUncheckedCreateWithoutBookInput> | Prisma.ImpressionCreateWithoutBookInput[] | Prisma.ImpressionUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ImpressionCreateOrConnectWithoutBookInput | Prisma.ImpressionCreateOrConnectWithoutBookInput[];
    createMany?: Prisma.ImpressionCreateManyBookInputEnvelope;
    connect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
};
export type ImpressionUpdateManyWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.ImpressionCreateWithoutBookInput, Prisma.ImpressionUncheckedCreateWithoutBookInput> | Prisma.ImpressionCreateWithoutBookInput[] | Prisma.ImpressionUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ImpressionCreateOrConnectWithoutBookInput | Prisma.ImpressionCreateOrConnectWithoutBookInput[];
    upsert?: Prisma.ImpressionUpsertWithWhereUniqueWithoutBookInput | Prisma.ImpressionUpsertWithWhereUniqueWithoutBookInput[];
    createMany?: Prisma.ImpressionCreateManyBookInputEnvelope;
    set?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    disconnect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    delete?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    connect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    update?: Prisma.ImpressionUpdateWithWhereUniqueWithoutBookInput | Prisma.ImpressionUpdateWithWhereUniqueWithoutBookInput[];
    updateMany?: Prisma.ImpressionUpdateManyWithWhereWithoutBookInput | Prisma.ImpressionUpdateManyWithWhereWithoutBookInput[];
    deleteMany?: Prisma.ImpressionScalarWhereInput | Prisma.ImpressionScalarWhereInput[];
};
export type ImpressionUncheckedUpdateManyWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.ImpressionCreateWithoutBookInput, Prisma.ImpressionUncheckedCreateWithoutBookInput> | Prisma.ImpressionCreateWithoutBookInput[] | Prisma.ImpressionUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ImpressionCreateOrConnectWithoutBookInput | Prisma.ImpressionCreateOrConnectWithoutBookInput[];
    upsert?: Prisma.ImpressionUpsertWithWhereUniqueWithoutBookInput | Prisma.ImpressionUpsertWithWhereUniqueWithoutBookInput[];
    createMany?: Prisma.ImpressionCreateManyBookInputEnvelope;
    set?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    disconnect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    delete?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    connect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    update?: Prisma.ImpressionUpdateWithWhereUniqueWithoutBookInput | Prisma.ImpressionUpdateWithWhereUniqueWithoutBookInput[];
    updateMany?: Prisma.ImpressionUpdateManyWithWhereWithoutBookInput | Prisma.ImpressionUpdateManyWithWhereWithoutBookInput[];
    deleteMany?: Prisma.ImpressionScalarWhereInput | Prisma.ImpressionScalarWhereInput[];
};
export type ImpressionCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ImpressionCreateWithoutUserInput, Prisma.ImpressionUncheckedCreateWithoutUserInput> | Prisma.ImpressionCreateWithoutUserInput[] | Prisma.ImpressionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ImpressionCreateOrConnectWithoutUserInput | Prisma.ImpressionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ImpressionCreateManyUserInputEnvelope;
    connect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
};
export type ImpressionUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ImpressionCreateWithoutUserInput, Prisma.ImpressionUncheckedCreateWithoutUserInput> | Prisma.ImpressionCreateWithoutUserInput[] | Prisma.ImpressionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ImpressionCreateOrConnectWithoutUserInput | Prisma.ImpressionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ImpressionCreateManyUserInputEnvelope;
    connect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
};
export type ImpressionUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ImpressionCreateWithoutUserInput, Prisma.ImpressionUncheckedCreateWithoutUserInput> | Prisma.ImpressionCreateWithoutUserInput[] | Prisma.ImpressionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ImpressionCreateOrConnectWithoutUserInput | Prisma.ImpressionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ImpressionUpsertWithWhereUniqueWithoutUserInput | Prisma.ImpressionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ImpressionCreateManyUserInputEnvelope;
    set?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    disconnect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    delete?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    connect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    update?: Prisma.ImpressionUpdateWithWhereUniqueWithoutUserInput | Prisma.ImpressionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ImpressionUpdateManyWithWhereWithoutUserInput | Prisma.ImpressionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ImpressionScalarWhereInput | Prisma.ImpressionScalarWhereInput[];
};
export type ImpressionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ImpressionCreateWithoutUserInput, Prisma.ImpressionUncheckedCreateWithoutUserInput> | Prisma.ImpressionCreateWithoutUserInput[] | Prisma.ImpressionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ImpressionCreateOrConnectWithoutUserInput | Prisma.ImpressionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ImpressionUpsertWithWhereUniqueWithoutUserInput | Prisma.ImpressionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ImpressionCreateManyUserInputEnvelope;
    set?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    disconnect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    delete?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    connect?: Prisma.ImpressionWhereUniqueInput | Prisma.ImpressionWhereUniqueInput[];
    update?: Prisma.ImpressionUpdateWithWhereUniqueWithoutUserInput | Prisma.ImpressionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ImpressionUpdateManyWithWhereWithoutUserInput | Prisma.ImpressionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ImpressionScalarWhereInput | Prisma.ImpressionScalarWhereInput[];
};
export type ImpressionCreatetagsInput = {
    set: string[];
};
export type ImpressionUpdatetagsInput = {
    set?: string[];
    push?: string | string[];
};
export type ImpressionCreateWithoutBookInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rating: number;
    tags?: Prisma.ImpressionCreatetagsInput | string[];
    comment?: string | null;
    user: Prisma.UserCreateNestedOneWithoutImpressionsInput;
};
export type ImpressionUncheckedCreateWithoutBookInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rating: number;
    tags?: Prisma.ImpressionCreatetagsInput | string[];
    comment?: string | null;
    userId: string;
};
export type ImpressionCreateOrConnectWithoutBookInput = {
    where: Prisma.ImpressionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImpressionCreateWithoutBookInput, Prisma.ImpressionUncheckedCreateWithoutBookInput>;
};
export type ImpressionCreateManyBookInputEnvelope = {
    data: Prisma.ImpressionCreateManyBookInput | Prisma.ImpressionCreateManyBookInput[];
    skipDuplicates?: boolean;
};
export type ImpressionUpsertWithWhereUniqueWithoutBookInput = {
    where: Prisma.ImpressionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ImpressionUpdateWithoutBookInput, Prisma.ImpressionUncheckedUpdateWithoutBookInput>;
    create: Prisma.XOR<Prisma.ImpressionCreateWithoutBookInput, Prisma.ImpressionUncheckedCreateWithoutBookInput>;
};
export type ImpressionUpdateWithWhereUniqueWithoutBookInput = {
    where: Prisma.ImpressionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ImpressionUpdateWithoutBookInput, Prisma.ImpressionUncheckedUpdateWithoutBookInput>;
};
export type ImpressionUpdateManyWithWhereWithoutBookInput = {
    where: Prisma.ImpressionScalarWhereInput;
    data: Prisma.XOR<Prisma.ImpressionUpdateManyMutationInput, Prisma.ImpressionUncheckedUpdateManyWithoutBookInput>;
};
export type ImpressionScalarWhereInput = {
    AND?: Prisma.ImpressionScalarWhereInput | Prisma.ImpressionScalarWhereInput[];
    OR?: Prisma.ImpressionScalarWhereInput[];
    NOT?: Prisma.ImpressionScalarWhereInput | Prisma.ImpressionScalarWhereInput[];
    id?: Prisma.StringFilter<"Impression"> | string;
    createdAt?: Prisma.DateTimeFilter<"Impression"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Impression"> | Date | string;
    rating?: Prisma.IntFilter<"Impression"> | number;
    tags?: Prisma.StringNullableListFilter<"Impression">;
    comment?: Prisma.StringNullableFilter<"Impression"> | string | null;
    userId?: Prisma.StringFilter<"Impression"> | string;
    bookId?: Prisma.StringFilter<"Impression"> | string;
};
export type ImpressionCreateWithoutUserInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rating: number;
    tags?: Prisma.ImpressionCreatetagsInput | string[];
    comment?: string | null;
    book: Prisma.BookCreateNestedOneWithoutImpressionsInput;
};
export type ImpressionUncheckedCreateWithoutUserInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rating: number;
    tags?: Prisma.ImpressionCreatetagsInput | string[];
    comment?: string | null;
    bookId: string;
};
export type ImpressionCreateOrConnectWithoutUserInput = {
    where: Prisma.ImpressionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImpressionCreateWithoutUserInput, Prisma.ImpressionUncheckedCreateWithoutUserInput>;
};
export type ImpressionCreateManyUserInputEnvelope = {
    data: Prisma.ImpressionCreateManyUserInput | Prisma.ImpressionCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type ImpressionUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.ImpressionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ImpressionUpdateWithoutUserInput, Prisma.ImpressionUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.ImpressionCreateWithoutUserInput, Prisma.ImpressionUncheckedCreateWithoutUserInput>;
};
export type ImpressionUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.ImpressionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ImpressionUpdateWithoutUserInput, Prisma.ImpressionUncheckedUpdateWithoutUserInput>;
};
export type ImpressionUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.ImpressionScalarWhereInput;
    data: Prisma.XOR<Prisma.ImpressionUpdateManyMutationInput, Prisma.ImpressionUncheckedUpdateManyWithoutUserInput>;
};
export type ImpressionCreateManyBookInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rating: number;
    tags?: Prisma.ImpressionCreatetagsInput | string[];
    comment?: string | null;
    userId: string;
};
export type ImpressionUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutImpressionsNestedInput;
};
export type ImpressionUncheckedUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ImpressionUncheckedUpdateManyWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ImpressionCreateManyUserInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    rating: number;
    tags?: Prisma.ImpressionCreatetagsInput | string[];
    comment?: string | null;
    bookId: string;
};
export type ImpressionUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    book?: Prisma.BookUpdateOneRequiredWithoutImpressionsNestedInput;
};
export type ImpressionUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ImpressionUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rating?: Prisma.IntFieldUpdateOperationsInput | number;
    tags?: Prisma.ImpressionUpdatetagsInput | string[];
    comment?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ImpressionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    rating?: boolean;
    tags?: boolean;
    comment?: boolean;
    userId?: boolean;
    bookId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["impression"]>;
export type ImpressionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    rating?: boolean;
    tags?: boolean;
    comment?: boolean;
    userId?: boolean;
    bookId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["impression"]>;
export type ImpressionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    rating?: boolean;
    tags?: boolean;
    comment?: boolean;
    userId?: boolean;
    bookId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["impression"]>;
export type ImpressionSelectScalar = {
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    rating?: boolean;
    tags?: boolean;
    comment?: boolean;
    userId?: boolean;
    bookId?: boolean;
};
export type ImpressionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "rating" | "tags" | "comment" | "userId" | "bookId", ExtArgs["result"]["impression"]>;
export type ImpressionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type ImpressionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type ImpressionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type $ImpressionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Impression";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        book: Prisma.$BookPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        rating: number;
        tags: string[];
        comment: string | null;
        userId: string;
        bookId: string;
    }, ExtArgs["result"]["impression"]>;
    composites: {};
};
export type ImpressionGetPayload<S extends boolean | null | undefined | ImpressionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ImpressionPayload, S>;
export type ImpressionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ImpressionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ImpressionCountAggregateInputType | true;
};
export interface ImpressionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Impression'];
        meta: {
            name: 'Impression';
        };
    };
    findUnique<T extends ImpressionFindUniqueArgs>(args: Prisma.SelectSubset<T, ImpressionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ImpressionClient<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ImpressionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ImpressionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ImpressionClient<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ImpressionFindFirstArgs>(args?: Prisma.SelectSubset<T, ImpressionFindFirstArgs<ExtArgs>>): Prisma.Prisma__ImpressionClient<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ImpressionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ImpressionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ImpressionClient<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ImpressionFindManyArgs>(args?: Prisma.SelectSubset<T, ImpressionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ImpressionCreateArgs>(args: Prisma.SelectSubset<T, ImpressionCreateArgs<ExtArgs>>): Prisma.Prisma__ImpressionClient<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ImpressionCreateManyArgs>(args?: Prisma.SelectSubset<T, ImpressionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ImpressionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ImpressionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ImpressionDeleteArgs>(args: Prisma.SelectSubset<T, ImpressionDeleteArgs<ExtArgs>>): Prisma.Prisma__ImpressionClient<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ImpressionUpdateArgs>(args: Prisma.SelectSubset<T, ImpressionUpdateArgs<ExtArgs>>): Prisma.Prisma__ImpressionClient<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ImpressionDeleteManyArgs>(args?: Prisma.SelectSubset<T, ImpressionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ImpressionUpdateManyArgs>(args: Prisma.SelectSubset<T, ImpressionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ImpressionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ImpressionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ImpressionUpsertArgs>(args: Prisma.SelectSubset<T, ImpressionUpsertArgs<ExtArgs>>): Prisma.Prisma__ImpressionClient<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ImpressionCountArgs>(args?: Prisma.Subset<T, ImpressionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ImpressionCountAggregateOutputType> : number>;
    aggregate<T extends ImpressionAggregateArgs>(args: Prisma.Subset<T, ImpressionAggregateArgs>): Prisma.PrismaPromise<GetImpressionAggregateType<T>>;
    groupBy<T extends ImpressionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ImpressionGroupByArgs['orderBy'];
    } : {
        orderBy?: ImpressionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ImpressionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetImpressionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ImpressionFieldRefs;
}
export interface Prisma__ImpressionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    book<T extends Prisma.BookDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BookDefaultArgs<ExtArgs>>): Prisma.Prisma__BookClient<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ImpressionFieldRefs {
    readonly id: Prisma.FieldRef<"Impression", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Impression", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Impression", 'DateTime'>;
    readonly rating: Prisma.FieldRef<"Impression", 'Int'>;
    readonly tags: Prisma.FieldRef<"Impression", 'String[]'>;
    readonly comment: Prisma.FieldRef<"Impression", 'String'>;
    readonly userId: Prisma.FieldRef<"Impression", 'String'>;
    readonly bookId: Prisma.FieldRef<"Impression", 'String'>;
}
export type ImpressionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
    where: Prisma.ImpressionWhereUniqueInput;
};
export type ImpressionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
    where: Prisma.ImpressionWhereUniqueInput;
};
export type ImpressionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
    where?: Prisma.ImpressionWhereInput;
    orderBy?: Prisma.ImpressionOrderByWithRelationInput | Prisma.ImpressionOrderByWithRelationInput[];
    cursor?: Prisma.ImpressionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImpressionScalarFieldEnum | Prisma.ImpressionScalarFieldEnum[];
};
export type ImpressionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
    where?: Prisma.ImpressionWhereInput;
    orderBy?: Prisma.ImpressionOrderByWithRelationInput | Prisma.ImpressionOrderByWithRelationInput[];
    cursor?: Prisma.ImpressionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImpressionScalarFieldEnum | Prisma.ImpressionScalarFieldEnum[];
};
export type ImpressionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
    where?: Prisma.ImpressionWhereInput;
    orderBy?: Prisma.ImpressionOrderByWithRelationInput | Prisma.ImpressionOrderByWithRelationInput[];
    cursor?: Prisma.ImpressionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ImpressionScalarFieldEnum | Prisma.ImpressionScalarFieldEnum[];
};
export type ImpressionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ImpressionCreateInput, Prisma.ImpressionUncheckedCreateInput>;
};
export type ImpressionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ImpressionCreateManyInput | Prisma.ImpressionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ImpressionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    data: Prisma.ImpressionCreateManyInput | Prisma.ImpressionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ImpressionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ImpressionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ImpressionUpdateInput, Prisma.ImpressionUncheckedUpdateInput>;
    where: Prisma.ImpressionWhereUniqueInput;
};
export type ImpressionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ImpressionUpdateManyMutationInput, Prisma.ImpressionUncheckedUpdateManyInput>;
    where?: Prisma.ImpressionWhereInput;
    limit?: number;
};
export type ImpressionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ImpressionUpdateManyMutationInput, Prisma.ImpressionUncheckedUpdateManyInput>;
    where?: Prisma.ImpressionWhereInput;
    limit?: number;
    include?: Prisma.ImpressionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ImpressionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
    where: Prisma.ImpressionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ImpressionCreateInput, Prisma.ImpressionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ImpressionUpdateInput, Prisma.ImpressionUncheckedUpdateInput>;
};
export type ImpressionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
    where: Prisma.ImpressionWhereUniqueInput;
};
export type ImpressionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImpressionWhereInput;
    limit?: number;
};
export type ImpressionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ImpressionSelect<ExtArgs> | null;
    omit?: Prisma.ImpressionOmit<ExtArgs> | null;
    include?: Prisma.ImpressionInclude<ExtArgs> | null;
};
