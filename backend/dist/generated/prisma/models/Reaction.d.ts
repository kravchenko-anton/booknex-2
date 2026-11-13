import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ReactionModel = runtime.Types.Result.DefaultSelection<Prisma.$ReactionPayload>;
export type AggregateReaction = {
    _count: ReactionCountAggregateOutputType | null;
    _avg: ReactionAvgAggregateOutputType | null;
    _sum: ReactionSumAggregateOutputType | null;
    _min: ReactionMinAggregateOutputType | null;
    _max: ReactionMaxAggregateOutputType | null;
};
export type ReactionAvgAggregateOutputType = {
    startOffset: number | null;
    endOffset: number | null;
};
export type ReactionSumAggregateOutputType = {
    startOffset: number | null;
    endOffset: number | null;
};
export type ReactionMinAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    type: string | null;
    description: string | null;
    text: string | null;
    xpath: string | null;
    startOffset: number | null;
    endOffset: number | null;
    userId: string | null;
    bookId: string | null;
};
export type ReactionMaxAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    type: string | null;
    description: string | null;
    text: string | null;
    xpath: string | null;
    startOffset: number | null;
    endOffset: number | null;
    userId: string | null;
    bookId: string | null;
};
export type ReactionCountAggregateOutputType = {
    id: number;
    createdAt: number;
    updatedAt: number;
    type: number;
    description: number;
    text: number;
    xpath: number;
    startOffset: number;
    endOffset: number;
    userId: number;
    bookId: number;
    _all: number;
};
export type ReactionAvgAggregateInputType = {
    startOffset?: true;
    endOffset?: true;
};
export type ReactionSumAggregateInputType = {
    startOffset?: true;
    endOffset?: true;
};
export type ReactionMinAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    type?: true;
    description?: true;
    text?: true;
    xpath?: true;
    startOffset?: true;
    endOffset?: true;
    userId?: true;
    bookId?: true;
};
export type ReactionMaxAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    type?: true;
    description?: true;
    text?: true;
    xpath?: true;
    startOffset?: true;
    endOffset?: true;
    userId?: true;
    bookId?: true;
};
export type ReactionCountAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    type?: true;
    description?: true;
    text?: true;
    xpath?: true;
    startOffset?: true;
    endOffset?: true;
    userId?: true;
    bookId?: true;
    _all?: true;
};
export type ReactionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReactionWhereInput;
    orderBy?: Prisma.ReactionOrderByWithRelationInput | Prisma.ReactionOrderByWithRelationInput[];
    cursor?: Prisma.ReactionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ReactionCountAggregateInputType;
    _avg?: ReactionAvgAggregateInputType;
    _sum?: ReactionSumAggregateInputType;
    _min?: ReactionMinAggregateInputType;
    _max?: ReactionMaxAggregateInputType;
};
export type GetReactionAggregateType<T extends ReactionAggregateArgs> = {
    [P in keyof T & keyof AggregateReaction]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateReaction[P]> : Prisma.GetScalarType<T[P], AggregateReaction[P]>;
};
export type ReactionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReactionWhereInput;
    orderBy?: Prisma.ReactionOrderByWithAggregationInput | Prisma.ReactionOrderByWithAggregationInput[];
    by: Prisma.ReactionScalarFieldEnum[] | Prisma.ReactionScalarFieldEnum;
    having?: Prisma.ReactionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ReactionCountAggregateInputType | true;
    _avg?: ReactionAvgAggregateInputType;
    _sum?: ReactionSumAggregateInputType;
    _min?: ReactionMinAggregateInputType;
    _max?: ReactionMaxAggregateInputType;
};
export type ReactionGroupByOutputType = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    type: string;
    description: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    userId: string;
    bookId: string;
    _count: ReactionCountAggregateOutputType | null;
    _avg: ReactionAvgAggregateOutputType | null;
    _sum: ReactionSumAggregateOutputType | null;
    _min: ReactionMinAggregateOutputType | null;
    _max: ReactionMaxAggregateOutputType | null;
};
export type GetReactionGroupByPayload<T extends ReactionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ReactionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ReactionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ReactionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ReactionGroupByOutputType[P]>;
}>>;
export type ReactionWhereInput = {
    AND?: Prisma.ReactionWhereInput | Prisma.ReactionWhereInput[];
    OR?: Prisma.ReactionWhereInput[];
    NOT?: Prisma.ReactionWhereInput | Prisma.ReactionWhereInput[];
    id?: Prisma.StringFilter<"Reaction"> | string;
    createdAt?: Prisma.DateTimeFilter<"Reaction"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Reaction"> | Date | string;
    type?: Prisma.StringFilter<"Reaction"> | string;
    description?: Prisma.StringNullableFilter<"Reaction"> | string | null;
    text?: Prisma.StringFilter<"Reaction"> | string;
    xpath?: Prisma.StringFilter<"Reaction"> | string;
    startOffset?: Prisma.IntFilter<"Reaction"> | number;
    endOffset?: Prisma.IntFilter<"Reaction"> | number;
    userId?: Prisma.StringFilter<"Reaction"> | string;
    bookId?: Prisma.StringFilter<"Reaction"> | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
};
export type ReactionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    text?: Prisma.SortOrder;
    xpath?: Prisma.SortOrder;
    startOffset?: Prisma.SortOrder;
    endOffset?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    book?: Prisma.BookOrderByWithRelationInput;
};
export type ReactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ReactionWhereInput | Prisma.ReactionWhereInput[];
    OR?: Prisma.ReactionWhereInput[];
    NOT?: Prisma.ReactionWhereInput | Prisma.ReactionWhereInput[];
    createdAt?: Prisma.DateTimeFilter<"Reaction"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Reaction"> | Date | string;
    type?: Prisma.StringFilter<"Reaction"> | string;
    description?: Prisma.StringNullableFilter<"Reaction"> | string | null;
    text?: Prisma.StringFilter<"Reaction"> | string;
    xpath?: Prisma.StringFilter<"Reaction"> | string;
    startOffset?: Prisma.IntFilter<"Reaction"> | number;
    endOffset?: Prisma.IntFilter<"Reaction"> | number;
    userId?: Prisma.StringFilter<"Reaction"> | string;
    bookId?: Prisma.StringFilter<"Reaction"> | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
}, "id">;
export type ReactionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    text?: Prisma.SortOrder;
    xpath?: Prisma.SortOrder;
    startOffset?: Prisma.SortOrder;
    endOffset?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    _count?: Prisma.ReactionCountOrderByAggregateInput;
    _avg?: Prisma.ReactionAvgOrderByAggregateInput;
    _max?: Prisma.ReactionMaxOrderByAggregateInput;
    _min?: Prisma.ReactionMinOrderByAggregateInput;
    _sum?: Prisma.ReactionSumOrderByAggregateInput;
};
export type ReactionScalarWhereWithAggregatesInput = {
    AND?: Prisma.ReactionScalarWhereWithAggregatesInput | Prisma.ReactionScalarWhereWithAggregatesInput[];
    OR?: Prisma.ReactionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ReactionScalarWhereWithAggregatesInput | Prisma.ReactionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Reaction"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Reaction"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Reaction"> | Date | string;
    type?: Prisma.StringWithAggregatesFilter<"Reaction"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Reaction"> | string | null;
    text?: Prisma.StringWithAggregatesFilter<"Reaction"> | string;
    xpath?: Prisma.StringWithAggregatesFilter<"Reaction"> | string;
    startOffset?: Prisma.IntWithAggregatesFilter<"Reaction"> | number;
    endOffset?: Prisma.IntWithAggregatesFilter<"Reaction"> | number;
    userId?: Prisma.StringWithAggregatesFilter<"Reaction"> | string;
    bookId?: Prisma.StringWithAggregatesFilter<"Reaction"> | string;
};
export type ReactionCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    type: string;
    description?: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    user: Prisma.UserCreateNestedOneWithoutReactionsInput;
    book: Prisma.BookCreateNestedOneWithoutReactionsInput;
};
export type ReactionUncheckedCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    type: string;
    description?: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    userId: string;
    bookId: string;
};
export type ReactionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    user?: Prisma.UserUpdateOneRequiredWithoutReactionsNestedInput;
    book?: Prisma.BookUpdateOneRequiredWithoutReactionsNestedInput;
};
export type ReactionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReactionCreateManyInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    type: string;
    description?: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    userId: string;
    bookId: string;
};
export type ReactionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ReactionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReactionListRelationFilter = {
    every?: Prisma.ReactionWhereInput;
    some?: Prisma.ReactionWhereInput;
    none?: Prisma.ReactionWhereInput;
};
export type ReactionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ReactionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    xpath?: Prisma.SortOrder;
    startOffset?: Prisma.SortOrder;
    endOffset?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
};
export type ReactionAvgOrderByAggregateInput = {
    startOffset?: Prisma.SortOrder;
    endOffset?: Prisma.SortOrder;
};
export type ReactionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    xpath?: Prisma.SortOrder;
    startOffset?: Prisma.SortOrder;
    endOffset?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
};
export type ReactionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    xpath?: Prisma.SortOrder;
    startOffset?: Prisma.SortOrder;
    endOffset?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
};
export type ReactionSumOrderByAggregateInput = {
    startOffset?: Prisma.SortOrder;
    endOffset?: Prisma.SortOrder;
};
export type ReactionCreateNestedManyWithoutBookInput = {
    create?: Prisma.XOR<Prisma.ReactionCreateWithoutBookInput, Prisma.ReactionUncheckedCreateWithoutBookInput> | Prisma.ReactionCreateWithoutBookInput[] | Prisma.ReactionUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ReactionCreateOrConnectWithoutBookInput | Prisma.ReactionCreateOrConnectWithoutBookInput[];
    createMany?: Prisma.ReactionCreateManyBookInputEnvelope;
    connect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
};
export type ReactionUncheckedCreateNestedManyWithoutBookInput = {
    create?: Prisma.XOR<Prisma.ReactionCreateWithoutBookInput, Prisma.ReactionUncheckedCreateWithoutBookInput> | Prisma.ReactionCreateWithoutBookInput[] | Prisma.ReactionUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ReactionCreateOrConnectWithoutBookInput | Prisma.ReactionCreateOrConnectWithoutBookInput[];
    createMany?: Prisma.ReactionCreateManyBookInputEnvelope;
    connect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
};
export type ReactionUpdateManyWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.ReactionCreateWithoutBookInput, Prisma.ReactionUncheckedCreateWithoutBookInput> | Prisma.ReactionCreateWithoutBookInput[] | Prisma.ReactionUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ReactionCreateOrConnectWithoutBookInput | Prisma.ReactionCreateOrConnectWithoutBookInput[];
    upsert?: Prisma.ReactionUpsertWithWhereUniqueWithoutBookInput | Prisma.ReactionUpsertWithWhereUniqueWithoutBookInput[];
    createMany?: Prisma.ReactionCreateManyBookInputEnvelope;
    set?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    disconnect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    delete?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    connect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    update?: Prisma.ReactionUpdateWithWhereUniqueWithoutBookInput | Prisma.ReactionUpdateWithWhereUniqueWithoutBookInput[];
    updateMany?: Prisma.ReactionUpdateManyWithWhereWithoutBookInput | Prisma.ReactionUpdateManyWithWhereWithoutBookInput[];
    deleteMany?: Prisma.ReactionScalarWhereInput | Prisma.ReactionScalarWhereInput[];
};
export type ReactionUncheckedUpdateManyWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.ReactionCreateWithoutBookInput, Prisma.ReactionUncheckedCreateWithoutBookInput> | Prisma.ReactionCreateWithoutBookInput[] | Prisma.ReactionUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ReactionCreateOrConnectWithoutBookInput | Prisma.ReactionCreateOrConnectWithoutBookInput[];
    upsert?: Prisma.ReactionUpsertWithWhereUniqueWithoutBookInput | Prisma.ReactionUpsertWithWhereUniqueWithoutBookInput[];
    createMany?: Prisma.ReactionCreateManyBookInputEnvelope;
    set?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    disconnect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    delete?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    connect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    update?: Prisma.ReactionUpdateWithWhereUniqueWithoutBookInput | Prisma.ReactionUpdateWithWhereUniqueWithoutBookInput[];
    updateMany?: Prisma.ReactionUpdateManyWithWhereWithoutBookInput | Prisma.ReactionUpdateManyWithWhereWithoutBookInput[];
    deleteMany?: Prisma.ReactionScalarWhereInput | Prisma.ReactionScalarWhereInput[];
};
export type ReactionCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ReactionCreateWithoutUserInput, Prisma.ReactionUncheckedCreateWithoutUserInput> | Prisma.ReactionCreateWithoutUserInput[] | Prisma.ReactionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ReactionCreateOrConnectWithoutUserInput | Prisma.ReactionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ReactionCreateManyUserInputEnvelope;
    connect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
};
export type ReactionUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ReactionCreateWithoutUserInput, Prisma.ReactionUncheckedCreateWithoutUserInput> | Prisma.ReactionCreateWithoutUserInput[] | Prisma.ReactionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ReactionCreateOrConnectWithoutUserInput | Prisma.ReactionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ReactionCreateManyUserInputEnvelope;
    connect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
};
export type ReactionUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ReactionCreateWithoutUserInput, Prisma.ReactionUncheckedCreateWithoutUserInput> | Prisma.ReactionCreateWithoutUserInput[] | Prisma.ReactionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ReactionCreateOrConnectWithoutUserInput | Prisma.ReactionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ReactionUpsertWithWhereUniqueWithoutUserInput | Prisma.ReactionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ReactionCreateManyUserInputEnvelope;
    set?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    disconnect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    delete?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    connect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    update?: Prisma.ReactionUpdateWithWhereUniqueWithoutUserInput | Prisma.ReactionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ReactionUpdateManyWithWhereWithoutUserInput | Prisma.ReactionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ReactionScalarWhereInput | Prisma.ReactionScalarWhereInput[];
};
export type ReactionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ReactionCreateWithoutUserInput, Prisma.ReactionUncheckedCreateWithoutUserInput> | Prisma.ReactionCreateWithoutUserInput[] | Prisma.ReactionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ReactionCreateOrConnectWithoutUserInput | Prisma.ReactionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ReactionUpsertWithWhereUniqueWithoutUserInput | Prisma.ReactionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ReactionCreateManyUserInputEnvelope;
    set?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    disconnect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    delete?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    connect?: Prisma.ReactionWhereUniqueInput | Prisma.ReactionWhereUniqueInput[];
    update?: Prisma.ReactionUpdateWithWhereUniqueWithoutUserInput | Prisma.ReactionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ReactionUpdateManyWithWhereWithoutUserInput | Prisma.ReactionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ReactionScalarWhereInput | Prisma.ReactionScalarWhereInput[];
};
export type ReactionCreateWithoutBookInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    type: string;
    description?: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    user: Prisma.UserCreateNestedOneWithoutReactionsInput;
};
export type ReactionUncheckedCreateWithoutBookInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    type: string;
    description?: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    userId: string;
};
export type ReactionCreateOrConnectWithoutBookInput = {
    where: Prisma.ReactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReactionCreateWithoutBookInput, Prisma.ReactionUncheckedCreateWithoutBookInput>;
};
export type ReactionCreateManyBookInputEnvelope = {
    data: Prisma.ReactionCreateManyBookInput | Prisma.ReactionCreateManyBookInput[];
    skipDuplicates?: boolean;
};
export type ReactionUpsertWithWhereUniqueWithoutBookInput = {
    where: Prisma.ReactionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ReactionUpdateWithoutBookInput, Prisma.ReactionUncheckedUpdateWithoutBookInput>;
    create: Prisma.XOR<Prisma.ReactionCreateWithoutBookInput, Prisma.ReactionUncheckedCreateWithoutBookInput>;
};
export type ReactionUpdateWithWhereUniqueWithoutBookInput = {
    where: Prisma.ReactionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ReactionUpdateWithoutBookInput, Prisma.ReactionUncheckedUpdateWithoutBookInput>;
};
export type ReactionUpdateManyWithWhereWithoutBookInput = {
    where: Prisma.ReactionScalarWhereInput;
    data: Prisma.XOR<Prisma.ReactionUpdateManyMutationInput, Prisma.ReactionUncheckedUpdateManyWithoutBookInput>;
};
export type ReactionScalarWhereInput = {
    AND?: Prisma.ReactionScalarWhereInput | Prisma.ReactionScalarWhereInput[];
    OR?: Prisma.ReactionScalarWhereInput[];
    NOT?: Prisma.ReactionScalarWhereInput | Prisma.ReactionScalarWhereInput[];
    id?: Prisma.StringFilter<"Reaction"> | string;
    createdAt?: Prisma.DateTimeFilter<"Reaction"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Reaction"> | Date | string;
    type?: Prisma.StringFilter<"Reaction"> | string;
    description?: Prisma.StringNullableFilter<"Reaction"> | string | null;
    text?: Prisma.StringFilter<"Reaction"> | string;
    xpath?: Prisma.StringFilter<"Reaction"> | string;
    startOffset?: Prisma.IntFilter<"Reaction"> | number;
    endOffset?: Prisma.IntFilter<"Reaction"> | number;
    userId?: Prisma.StringFilter<"Reaction"> | string;
    bookId?: Prisma.StringFilter<"Reaction"> | string;
};
export type ReactionCreateWithoutUserInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    type: string;
    description?: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    book: Prisma.BookCreateNestedOneWithoutReactionsInput;
};
export type ReactionUncheckedCreateWithoutUserInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    type: string;
    description?: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    bookId: string;
};
export type ReactionCreateOrConnectWithoutUserInput = {
    where: Prisma.ReactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReactionCreateWithoutUserInput, Prisma.ReactionUncheckedCreateWithoutUserInput>;
};
export type ReactionCreateManyUserInputEnvelope = {
    data: Prisma.ReactionCreateManyUserInput | Prisma.ReactionCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type ReactionUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.ReactionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ReactionUpdateWithoutUserInput, Prisma.ReactionUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.ReactionCreateWithoutUserInput, Prisma.ReactionUncheckedCreateWithoutUserInput>;
};
export type ReactionUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.ReactionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ReactionUpdateWithoutUserInput, Prisma.ReactionUncheckedUpdateWithoutUserInput>;
};
export type ReactionUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.ReactionScalarWhereInput;
    data: Prisma.XOR<Prisma.ReactionUpdateManyMutationInput, Prisma.ReactionUncheckedUpdateManyWithoutUserInput>;
};
export type ReactionCreateManyBookInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    type: string;
    description?: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    userId: string;
};
export type ReactionUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    user?: Prisma.UserUpdateOneRequiredWithoutReactionsNestedInput;
};
export type ReactionUncheckedUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReactionUncheckedUpdateManyWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReactionCreateManyUserInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    type: string;
    description?: string | null;
    text: string;
    xpath: string;
    startOffset: number;
    endOffset: number;
    bookId: string;
};
export type ReactionUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    book?: Prisma.BookUpdateOneRequiredWithoutReactionsNestedInput;
};
export type ReactionUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReactionUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    xpath?: Prisma.StringFieldUpdateOperationsInput | string;
    startOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    endOffset?: Prisma.IntFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReactionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    type?: boolean;
    description?: boolean;
    text?: boolean;
    xpath?: boolean;
    startOffset?: boolean;
    endOffset?: boolean;
    userId?: boolean;
    bookId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["reaction"]>;
export type ReactionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    type?: boolean;
    description?: boolean;
    text?: boolean;
    xpath?: boolean;
    startOffset?: boolean;
    endOffset?: boolean;
    userId?: boolean;
    bookId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["reaction"]>;
export type ReactionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    type?: boolean;
    description?: boolean;
    text?: boolean;
    xpath?: boolean;
    startOffset?: boolean;
    endOffset?: boolean;
    userId?: boolean;
    bookId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["reaction"]>;
export type ReactionSelectScalar = {
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    type?: boolean;
    description?: boolean;
    text?: boolean;
    xpath?: boolean;
    startOffset?: boolean;
    endOffset?: boolean;
    userId?: boolean;
    bookId?: boolean;
};
export type ReactionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "type" | "description" | "text" | "xpath" | "startOffset" | "endOffset" | "userId" | "bookId", ExtArgs["result"]["reaction"]>;
export type ReactionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type ReactionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type ReactionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type $ReactionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Reaction";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        book: Prisma.$BookPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: string;
        description: string | null;
        text: string;
        xpath: string;
        startOffset: number;
        endOffset: number;
        userId: string;
        bookId: string;
    }, ExtArgs["result"]["reaction"]>;
    composites: {};
};
export type ReactionGetPayload<S extends boolean | null | undefined | ReactionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ReactionPayload, S>;
export type ReactionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ReactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ReactionCountAggregateInputType | true;
};
export interface ReactionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Reaction'];
        meta: {
            name: 'Reaction';
        };
    };
    findUnique<T extends ReactionFindUniqueArgs>(args: Prisma.SelectSubset<T, ReactionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ReactionClient<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ReactionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ReactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ReactionClient<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ReactionFindFirstArgs>(args?: Prisma.SelectSubset<T, ReactionFindFirstArgs<ExtArgs>>): Prisma.Prisma__ReactionClient<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ReactionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ReactionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ReactionClient<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ReactionFindManyArgs>(args?: Prisma.SelectSubset<T, ReactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ReactionCreateArgs>(args: Prisma.SelectSubset<T, ReactionCreateArgs<ExtArgs>>): Prisma.Prisma__ReactionClient<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ReactionCreateManyArgs>(args?: Prisma.SelectSubset<T, ReactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ReactionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ReactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ReactionDeleteArgs>(args: Prisma.SelectSubset<T, ReactionDeleteArgs<ExtArgs>>): Prisma.Prisma__ReactionClient<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ReactionUpdateArgs>(args: Prisma.SelectSubset<T, ReactionUpdateArgs<ExtArgs>>): Prisma.Prisma__ReactionClient<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ReactionDeleteManyArgs>(args?: Prisma.SelectSubset<T, ReactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ReactionUpdateManyArgs>(args: Prisma.SelectSubset<T, ReactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ReactionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ReactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ReactionUpsertArgs>(args: Prisma.SelectSubset<T, ReactionUpsertArgs<ExtArgs>>): Prisma.Prisma__ReactionClient<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ReactionCountArgs>(args?: Prisma.Subset<T, ReactionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ReactionCountAggregateOutputType> : number>;
    aggregate<T extends ReactionAggregateArgs>(args: Prisma.Subset<T, ReactionAggregateArgs>): Prisma.PrismaPromise<GetReactionAggregateType<T>>;
    groupBy<T extends ReactionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ReactionGroupByArgs['orderBy'];
    } : {
        orderBy?: ReactionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ReactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ReactionFieldRefs;
}
export interface Prisma__ReactionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    book<T extends Prisma.BookDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BookDefaultArgs<ExtArgs>>): Prisma.Prisma__BookClient<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ReactionFieldRefs {
    readonly id: Prisma.FieldRef<"Reaction", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Reaction", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Reaction", 'DateTime'>;
    readonly type: Prisma.FieldRef<"Reaction", 'String'>;
    readonly description: Prisma.FieldRef<"Reaction", 'String'>;
    readonly text: Prisma.FieldRef<"Reaction", 'String'>;
    readonly xpath: Prisma.FieldRef<"Reaction", 'String'>;
    readonly startOffset: Prisma.FieldRef<"Reaction", 'Int'>;
    readonly endOffset: Prisma.FieldRef<"Reaction", 'Int'>;
    readonly userId: Prisma.FieldRef<"Reaction", 'String'>;
    readonly bookId: Prisma.FieldRef<"Reaction", 'String'>;
}
export type ReactionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    where: Prisma.ReactionWhereUniqueInput;
};
export type ReactionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    where: Prisma.ReactionWhereUniqueInput;
};
export type ReactionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    where?: Prisma.ReactionWhereInput;
    orderBy?: Prisma.ReactionOrderByWithRelationInput | Prisma.ReactionOrderByWithRelationInput[];
    cursor?: Prisma.ReactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReactionScalarFieldEnum | Prisma.ReactionScalarFieldEnum[];
};
export type ReactionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    where?: Prisma.ReactionWhereInput;
    orderBy?: Prisma.ReactionOrderByWithRelationInput | Prisma.ReactionOrderByWithRelationInput[];
    cursor?: Prisma.ReactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReactionScalarFieldEnum | Prisma.ReactionScalarFieldEnum[];
};
export type ReactionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    where?: Prisma.ReactionWhereInput;
    orderBy?: Prisma.ReactionOrderByWithRelationInput | Prisma.ReactionOrderByWithRelationInput[];
    cursor?: Prisma.ReactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReactionScalarFieldEnum | Prisma.ReactionScalarFieldEnum[];
};
export type ReactionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReactionCreateInput, Prisma.ReactionUncheckedCreateInput>;
};
export type ReactionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ReactionCreateManyInput | Prisma.ReactionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ReactionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    data: Prisma.ReactionCreateManyInput | Prisma.ReactionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ReactionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ReactionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReactionUpdateInput, Prisma.ReactionUncheckedUpdateInput>;
    where: Prisma.ReactionWhereUniqueInput;
};
export type ReactionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ReactionUpdateManyMutationInput, Prisma.ReactionUncheckedUpdateManyInput>;
    where?: Prisma.ReactionWhereInput;
    limit?: number;
};
export type ReactionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReactionUpdateManyMutationInput, Prisma.ReactionUncheckedUpdateManyInput>;
    where?: Prisma.ReactionWhereInput;
    limit?: number;
    include?: Prisma.ReactionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ReactionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    where: Prisma.ReactionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReactionCreateInput, Prisma.ReactionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ReactionUpdateInput, Prisma.ReactionUncheckedUpdateInput>;
};
export type ReactionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    where: Prisma.ReactionWhereUniqueInput;
};
export type ReactionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReactionWhereInput;
    limit?: number;
};
export type ReactionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    include?: Prisma.ReactionInclude<ExtArgs> | null;
};
