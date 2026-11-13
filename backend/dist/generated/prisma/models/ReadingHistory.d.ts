import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ReadingHistoryModel = runtime.Types.Result.DefaultSelection<Prisma.$ReadingHistoryPayload>;
export type AggregateReadingHistory = {
    _count: ReadingHistoryCountAggregateOutputType | null;
    _avg: ReadingHistoryAvgAggregateOutputType | null;
    _sum: ReadingHistorySumAggregateOutputType | null;
    _min: ReadingHistoryMinAggregateOutputType | null;
    _max: ReadingHistoryMaxAggregateOutputType | null;
};
export type ReadingHistoryAvgAggregateOutputType = {
    readingTimeMs: number | null;
    scrollPosition: number | null;
    startProgress: number | null;
    endProgress: number | null;
    progressDelta: number | null;
};
export type ReadingHistorySumAggregateOutputType = {
    readingTimeMs: number | null;
    scrollPosition: number | null;
    startProgress: number | null;
    endProgress: number | null;
    progressDelta: number | null;
};
export type ReadingHistoryMinAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    clientSessionId: string | null;
    startDate: Date | null;
    endDate: Date | null;
    readingTimeMs: number | null;
    scrollPosition: number | null;
    startProgress: number | null;
    endProgress: number | null;
    progressDelta: number | null;
    bookId: string | null;
    userId: string | null;
};
export type ReadingHistoryMaxAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    clientSessionId: string | null;
    startDate: Date | null;
    endDate: Date | null;
    readingTimeMs: number | null;
    scrollPosition: number | null;
    startProgress: number | null;
    endProgress: number | null;
    progressDelta: number | null;
    bookId: string | null;
    userId: string | null;
};
export type ReadingHistoryCountAggregateOutputType = {
    id: number;
    createdAt: number;
    updatedAt: number;
    clientSessionId: number;
    startDate: number;
    endDate: number;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    bookId: number;
    userId: number;
    _all: number;
};
export type ReadingHistoryAvgAggregateInputType = {
    readingTimeMs?: true;
    scrollPosition?: true;
    startProgress?: true;
    endProgress?: true;
    progressDelta?: true;
};
export type ReadingHistorySumAggregateInputType = {
    readingTimeMs?: true;
    scrollPosition?: true;
    startProgress?: true;
    endProgress?: true;
    progressDelta?: true;
};
export type ReadingHistoryMinAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    clientSessionId?: true;
    startDate?: true;
    endDate?: true;
    readingTimeMs?: true;
    scrollPosition?: true;
    startProgress?: true;
    endProgress?: true;
    progressDelta?: true;
    bookId?: true;
    userId?: true;
};
export type ReadingHistoryMaxAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    clientSessionId?: true;
    startDate?: true;
    endDate?: true;
    readingTimeMs?: true;
    scrollPosition?: true;
    startProgress?: true;
    endProgress?: true;
    progressDelta?: true;
    bookId?: true;
    userId?: true;
};
export type ReadingHistoryCountAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    clientSessionId?: true;
    startDate?: true;
    endDate?: true;
    readingTimeMs?: true;
    scrollPosition?: true;
    startProgress?: true;
    endProgress?: true;
    progressDelta?: true;
    bookId?: true;
    userId?: true;
    _all?: true;
};
export type ReadingHistoryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReadingHistoryWhereInput;
    orderBy?: Prisma.ReadingHistoryOrderByWithRelationInput | Prisma.ReadingHistoryOrderByWithRelationInput[];
    cursor?: Prisma.ReadingHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ReadingHistoryCountAggregateInputType;
    _avg?: ReadingHistoryAvgAggregateInputType;
    _sum?: ReadingHistorySumAggregateInputType;
    _min?: ReadingHistoryMinAggregateInputType;
    _max?: ReadingHistoryMaxAggregateInputType;
};
export type GetReadingHistoryAggregateType<T extends ReadingHistoryAggregateArgs> = {
    [P in keyof T & keyof AggregateReadingHistory]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateReadingHistory[P]> : Prisma.GetScalarType<T[P], AggregateReadingHistory[P]>;
};
export type ReadingHistoryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReadingHistoryWhereInput;
    orderBy?: Prisma.ReadingHistoryOrderByWithAggregationInput | Prisma.ReadingHistoryOrderByWithAggregationInput[];
    by: Prisma.ReadingHistoryScalarFieldEnum[] | Prisma.ReadingHistoryScalarFieldEnum;
    having?: Prisma.ReadingHistoryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ReadingHistoryCountAggregateInputType | true;
    _avg?: ReadingHistoryAvgAggregateInputType;
    _sum?: ReadingHistorySumAggregateInputType;
    _min?: ReadingHistoryMinAggregateInputType;
    _max?: ReadingHistoryMaxAggregateInputType;
};
export type ReadingHistoryGroupByOutputType = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    clientSessionId: string | null;
    startDate: Date;
    endDate: Date;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    bookId: string;
    userId: string;
    _count: ReadingHistoryCountAggregateOutputType | null;
    _avg: ReadingHistoryAvgAggregateOutputType | null;
    _sum: ReadingHistorySumAggregateOutputType | null;
    _min: ReadingHistoryMinAggregateOutputType | null;
    _max: ReadingHistoryMaxAggregateOutputType | null;
};
export type GetReadingHistoryGroupByPayload<T extends ReadingHistoryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ReadingHistoryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ReadingHistoryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ReadingHistoryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ReadingHistoryGroupByOutputType[P]>;
}>>;
export type ReadingHistoryWhereInput = {
    AND?: Prisma.ReadingHistoryWhereInput | Prisma.ReadingHistoryWhereInput[];
    OR?: Prisma.ReadingHistoryWhereInput[];
    NOT?: Prisma.ReadingHistoryWhereInput | Prisma.ReadingHistoryWhereInput[];
    id?: Prisma.StringFilter<"ReadingHistory"> | string;
    createdAt?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    clientSessionId?: Prisma.StringNullableFilter<"ReadingHistory"> | string | null;
    startDate?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    readingTimeMs?: Prisma.IntFilter<"ReadingHistory"> | number;
    scrollPosition?: Prisma.IntFilter<"ReadingHistory"> | number;
    startProgress?: Prisma.FloatFilter<"ReadingHistory"> | number;
    endProgress?: Prisma.FloatFilter<"ReadingHistory"> | number;
    progressDelta?: Prisma.FloatFilter<"ReadingHistory"> | number;
    bookId?: Prisma.StringFilter<"ReadingHistory"> | string;
    userId?: Prisma.StringFilter<"ReadingHistory"> | string;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type ReadingHistoryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    clientSessionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    readingTimeMs?: Prisma.SortOrder;
    scrollPosition?: Prisma.SortOrder;
    startProgress?: Prisma.SortOrder;
    endProgress?: Prisma.SortOrder;
    progressDelta?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    book?: Prisma.BookOrderByWithRelationInput;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type ReadingHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    clientSessionId?: string;
    AND?: Prisma.ReadingHistoryWhereInput | Prisma.ReadingHistoryWhereInput[];
    OR?: Prisma.ReadingHistoryWhereInput[];
    NOT?: Prisma.ReadingHistoryWhereInput | Prisma.ReadingHistoryWhereInput[];
    createdAt?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    startDate?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    readingTimeMs?: Prisma.IntFilter<"ReadingHistory"> | number;
    scrollPosition?: Prisma.IntFilter<"ReadingHistory"> | number;
    startProgress?: Prisma.FloatFilter<"ReadingHistory"> | number;
    endProgress?: Prisma.FloatFilter<"ReadingHistory"> | number;
    progressDelta?: Prisma.FloatFilter<"ReadingHistory"> | number;
    bookId?: Prisma.StringFilter<"ReadingHistory"> | string;
    userId?: Prisma.StringFilter<"ReadingHistory"> | string;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id" | "clientSessionId">;
export type ReadingHistoryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    clientSessionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    readingTimeMs?: Prisma.SortOrder;
    scrollPosition?: Prisma.SortOrder;
    startProgress?: Prisma.SortOrder;
    endProgress?: Prisma.SortOrder;
    progressDelta?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    _count?: Prisma.ReadingHistoryCountOrderByAggregateInput;
    _avg?: Prisma.ReadingHistoryAvgOrderByAggregateInput;
    _max?: Prisma.ReadingHistoryMaxOrderByAggregateInput;
    _min?: Prisma.ReadingHistoryMinOrderByAggregateInput;
    _sum?: Prisma.ReadingHistorySumOrderByAggregateInput;
};
export type ReadingHistoryScalarWhereWithAggregatesInput = {
    AND?: Prisma.ReadingHistoryScalarWhereWithAggregatesInput | Prisma.ReadingHistoryScalarWhereWithAggregatesInput[];
    OR?: Prisma.ReadingHistoryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ReadingHistoryScalarWhereWithAggregatesInput | Prisma.ReadingHistoryScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"ReadingHistory"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ReadingHistory"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ReadingHistory"> | Date | string;
    clientSessionId?: Prisma.StringNullableWithAggregatesFilter<"ReadingHistory"> | string | null;
    startDate?: Prisma.DateTimeWithAggregatesFilter<"ReadingHistory"> | Date | string;
    endDate?: Prisma.DateTimeWithAggregatesFilter<"ReadingHistory"> | Date | string;
    readingTimeMs?: Prisma.IntWithAggregatesFilter<"ReadingHistory"> | number;
    scrollPosition?: Prisma.IntWithAggregatesFilter<"ReadingHistory"> | number;
    startProgress?: Prisma.FloatWithAggregatesFilter<"ReadingHistory"> | number;
    endProgress?: Prisma.FloatWithAggregatesFilter<"ReadingHistory"> | number;
    progressDelta?: Prisma.FloatWithAggregatesFilter<"ReadingHistory"> | number;
    bookId?: Prisma.StringWithAggregatesFilter<"ReadingHistory"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"ReadingHistory"> | string;
};
export type ReadingHistoryCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clientSessionId?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    book: Prisma.BookCreateNestedOneWithoutReadingHistoryInput;
    user: Prisma.UserCreateNestedOneWithoutReadingHistoryInput;
};
export type ReadingHistoryUncheckedCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clientSessionId?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    bookId: string;
    userId: string;
};
export type ReadingHistoryUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
    book?: Prisma.BookUpdateOneRequiredWithoutReadingHistoryNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutReadingHistoryNestedInput;
};
export type ReadingHistoryUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReadingHistoryCreateManyInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clientSessionId?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    bookId: string;
    userId: string;
};
export type ReadingHistoryUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
};
export type ReadingHistoryUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReadingHistoryListRelationFilter = {
    every?: Prisma.ReadingHistoryWhereInput;
    some?: Prisma.ReadingHistoryWhereInput;
    none?: Prisma.ReadingHistoryWhereInput;
};
export type ReadingHistoryOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ReadingHistoryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    clientSessionId?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    readingTimeMs?: Prisma.SortOrder;
    scrollPosition?: Prisma.SortOrder;
    startProgress?: Prisma.SortOrder;
    endProgress?: Prisma.SortOrder;
    progressDelta?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type ReadingHistoryAvgOrderByAggregateInput = {
    readingTimeMs?: Prisma.SortOrder;
    scrollPosition?: Prisma.SortOrder;
    startProgress?: Prisma.SortOrder;
    endProgress?: Prisma.SortOrder;
    progressDelta?: Prisma.SortOrder;
};
export type ReadingHistoryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    clientSessionId?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    readingTimeMs?: Prisma.SortOrder;
    scrollPosition?: Prisma.SortOrder;
    startProgress?: Prisma.SortOrder;
    endProgress?: Prisma.SortOrder;
    progressDelta?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type ReadingHistoryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    clientSessionId?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    readingTimeMs?: Prisma.SortOrder;
    scrollPosition?: Prisma.SortOrder;
    startProgress?: Prisma.SortOrder;
    endProgress?: Prisma.SortOrder;
    progressDelta?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type ReadingHistorySumOrderByAggregateInput = {
    readingTimeMs?: Prisma.SortOrder;
    scrollPosition?: Prisma.SortOrder;
    startProgress?: Prisma.SortOrder;
    endProgress?: Prisma.SortOrder;
    progressDelta?: Prisma.SortOrder;
};
export type ReadingHistoryCreateNestedManyWithoutBookInput = {
    create?: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutBookInput, Prisma.ReadingHistoryUncheckedCreateWithoutBookInput> | Prisma.ReadingHistoryCreateWithoutBookInput[] | Prisma.ReadingHistoryUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ReadingHistoryCreateOrConnectWithoutBookInput | Prisma.ReadingHistoryCreateOrConnectWithoutBookInput[];
    createMany?: Prisma.ReadingHistoryCreateManyBookInputEnvelope;
    connect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
};
export type ReadingHistoryUncheckedCreateNestedManyWithoutBookInput = {
    create?: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutBookInput, Prisma.ReadingHistoryUncheckedCreateWithoutBookInput> | Prisma.ReadingHistoryCreateWithoutBookInput[] | Prisma.ReadingHistoryUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ReadingHistoryCreateOrConnectWithoutBookInput | Prisma.ReadingHistoryCreateOrConnectWithoutBookInput[];
    createMany?: Prisma.ReadingHistoryCreateManyBookInputEnvelope;
    connect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
};
export type ReadingHistoryUpdateManyWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutBookInput, Prisma.ReadingHistoryUncheckedCreateWithoutBookInput> | Prisma.ReadingHistoryCreateWithoutBookInput[] | Prisma.ReadingHistoryUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ReadingHistoryCreateOrConnectWithoutBookInput | Prisma.ReadingHistoryCreateOrConnectWithoutBookInput[];
    upsert?: Prisma.ReadingHistoryUpsertWithWhereUniqueWithoutBookInput | Prisma.ReadingHistoryUpsertWithWhereUniqueWithoutBookInput[];
    createMany?: Prisma.ReadingHistoryCreateManyBookInputEnvelope;
    set?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    disconnect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    delete?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    connect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    update?: Prisma.ReadingHistoryUpdateWithWhereUniqueWithoutBookInput | Prisma.ReadingHistoryUpdateWithWhereUniqueWithoutBookInput[];
    updateMany?: Prisma.ReadingHistoryUpdateManyWithWhereWithoutBookInput | Prisma.ReadingHistoryUpdateManyWithWhereWithoutBookInput[];
    deleteMany?: Prisma.ReadingHistoryScalarWhereInput | Prisma.ReadingHistoryScalarWhereInput[];
};
export type ReadingHistoryUncheckedUpdateManyWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutBookInput, Prisma.ReadingHistoryUncheckedCreateWithoutBookInput> | Prisma.ReadingHistoryCreateWithoutBookInput[] | Prisma.ReadingHistoryUncheckedCreateWithoutBookInput[];
    connectOrCreate?: Prisma.ReadingHistoryCreateOrConnectWithoutBookInput | Prisma.ReadingHistoryCreateOrConnectWithoutBookInput[];
    upsert?: Prisma.ReadingHistoryUpsertWithWhereUniqueWithoutBookInput | Prisma.ReadingHistoryUpsertWithWhereUniqueWithoutBookInput[];
    createMany?: Prisma.ReadingHistoryCreateManyBookInputEnvelope;
    set?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    disconnect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    delete?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    connect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    update?: Prisma.ReadingHistoryUpdateWithWhereUniqueWithoutBookInput | Prisma.ReadingHistoryUpdateWithWhereUniqueWithoutBookInput[];
    updateMany?: Prisma.ReadingHistoryUpdateManyWithWhereWithoutBookInput | Prisma.ReadingHistoryUpdateManyWithWhereWithoutBookInput[];
    deleteMany?: Prisma.ReadingHistoryScalarWhereInput | Prisma.ReadingHistoryScalarWhereInput[];
};
export type ReadingHistoryCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutUserInput, Prisma.ReadingHistoryUncheckedCreateWithoutUserInput> | Prisma.ReadingHistoryCreateWithoutUserInput[] | Prisma.ReadingHistoryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ReadingHistoryCreateOrConnectWithoutUserInput | Prisma.ReadingHistoryCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ReadingHistoryCreateManyUserInputEnvelope;
    connect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
};
export type ReadingHistoryUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutUserInput, Prisma.ReadingHistoryUncheckedCreateWithoutUserInput> | Prisma.ReadingHistoryCreateWithoutUserInput[] | Prisma.ReadingHistoryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ReadingHistoryCreateOrConnectWithoutUserInput | Prisma.ReadingHistoryCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ReadingHistoryCreateManyUserInputEnvelope;
    connect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
};
export type ReadingHistoryUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutUserInput, Prisma.ReadingHistoryUncheckedCreateWithoutUserInput> | Prisma.ReadingHistoryCreateWithoutUserInput[] | Prisma.ReadingHistoryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ReadingHistoryCreateOrConnectWithoutUserInput | Prisma.ReadingHistoryCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ReadingHistoryUpsertWithWhereUniqueWithoutUserInput | Prisma.ReadingHistoryUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ReadingHistoryCreateManyUserInputEnvelope;
    set?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    disconnect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    delete?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    connect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    update?: Prisma.ReadingHistoryUpdateWithWhereUniqueWithoutUserInput | Prisma.ReadingHistoryUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ReadingHistoryUpdateManyWithWhereWithoutUserInput | Prisma.ReadingHistoryUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ReadingHistoryScalarWhereInput | Prisma.ReadingHistoryScalarWhereInput[];
};
export type ReadingHistoryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutUserInput, Prisma.ReadingHistoryUncheckedCreateWithoutUserInput> | Prisma.ReadingHistoryCreateWithoutUserInput[] | Prisma.ReadingHistoryUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ReadingHistoryCreateOrConnectWithoutUserInput | Prisma.ReadingHistoryCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ReadingHistoryUpsertWithWhereUniqueWithoutUserInput | Prisma.ReadingHistoryUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ReadingHistoryCreateManyUserInputEnvelope;
    set?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    disconnect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    delete?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    connect?: Prisma.ReadingHistoryWhereUniqueInput | Prisma.ReadingHistoryWhereUniqueInput[];
    update?: Prisma.ReadingHistoryUpdateWithWhereUniqueWithoutUserInput | Prisma.ReadingHistoryUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ReadingHistoryUpdateManyWithWhereWithoutUserInput | Prisma.ReadingHistoryUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ReadingHistoryScalarWhereInput | Prisma.ReadingHistoryScalarWhereInput[];
};
export type ReadingHistoryCreateWithoutBookInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clientSessionId?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    user: Prisma.UserCreateNestedOneWithoutReadingHistoryInput;
};
export type ReadingHistoryUncheckedCreateWithoutBookInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clientSessionId?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    userId: string;
};
export type ReadingHistoryCreateOrConnectWithoutBookInput = {
    where: Prisma.ReadingHistoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutBookInput, Prisma.ReadingHistoryUncheckedCreateWithoutBookInput>;
};
export type ReadingHistoryCreateManyBookInputEnvelope = {
    data: Prisma.ReadingHistoryCreateManyBookInput | Prisma.ReadingHistoryCreateManyBookInput[];
    skipDuplicates?: boolean;
};
export type ReadingHistoryUpsertWithWhereUniqueWithoutBookInput = {
    where: Prisma.ReadingHistoryWhereUniqueInput;
    update: Prisma.XOR<Prisma.ReadingHistoryUpdateWithoutBookInput, Prisma.ReadingHistoryUncheckedUpdateWithoutBookInput>;
    create: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutBookInput, Prisma.ReadingHistoryUncheckedCreateWithoutBookInput>;
};
export type ReadingHistoryUpdateWithWhereUniqueWithoutBookInput = {
    where: Prisma.ReadingHistoryWhereUniqueInput;
    data: Prisma.XOR<Prisma.ReadingHistoryUpdateWithoutBookInput, Prisma.ReadingHistoryUncheckedUpdateWithoutBookInput>;
};
export type ReadingHistoryUpdateManyWithWhereWithoutBookInput = {
    where: Prisma.ReadingHistoryScalarWhereInput;
    data: Prisma.XOR<Prisma.ReadingHistoryUpdateManyMutationInput, Prisma.ReadingHistoryUncheckedUpdateManyWithoutBookInput>;
};
export type ReadingHistoryScalarWhereInput = {
    AND?: Prisma.ReadingHistoryScalarWhereInput | Prisma.ReadingHistoryScalarWhereInput[];
    OR?: Prisma.ReadingHistoryScalarWhereInput[];
    NOT?: Prisma.ReadingHistoryScalarWhereInput | Prisma.ReadingHistoryScalarWhereInput[];
    id?: Prisma.StringFilter<"ReadingHistory"> | string;
    createdAt?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    clientSessionId?: Prisma.StringNullableFilter<"ReadingHistory"> | string | null;
    startDate?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"ReadingHistory"> | Date | string;
    readingTimeMs?: Prisma.IntFilter<"ReadingHistory"> | number;
    scrollPosition?: Prisma.IntFilter<"ReadingHistory"> | number;
    startProgress?: Prisma.FloatFilter<"ReadingHistory"> | number;
    endProgress?: Prisma.FloatFilter<"ReadingHistory"> | number;
    progressDelta?: Prisma.FloatFilter<"ReadingHistory"> | number;
    bookId?: Prisma.StringFilter<"ReadingHistory"> | string;
    userId?: Prisma.StringFilter<"ReadingHistory"> | string;
};
export type ReadingHistoryCreateWithoutUserInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clientSessionId?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    book: Prisma.BookCreateNestedOneWithoutReadingHistoryInput;
};
export type ReadingHistoryUncheckedCreateWithoutUserInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clientSessionId?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    bookId: string;
};
export type ReadingHistoryCreateOrConnectWithoutUserInput = {
    where: Prisma.ReadingHistoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutUserInput, Prisma.ReadingHistoryUncheckedCreateWithoutUserInput>;
};
export type ReadingHistoryCreateManyUserInputEnvelope = {
    data: Prisma.ReadingHistoryCreateManyUserInput | Prisma.ReadingHistoryCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type ReadingHistoryUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.ReadingHistoryWhereUniqueInput;
    update: Prisma.XOR<Prisma.ReadingHistoryUpdateWithoutUserInput, Prisma.ReadingHistoryUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.ReadingHistoryCreateWithoutUserInput, Prisma.ReadingHistoryUncheckedCreateWithoutUserInput>;
};
export type ReadingHistoryUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.ReadingHistoryWhereUniqueInput;
    data: Prisma.XOR<Prisma.ReadingHistoryUpdateWithoutUserInput, Prisma.ReadingHistoryUncheckedUpdateWithoutUserInput>;
};
export type ReadingHistoryUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.ReadingHistoryScalarWhereInput;
    data: Prisma.XOR<Prisma.ReadingHistoryUpdateManyMutationInput, Prisma.ReadingHistoryUncheckedUpdateManyWithoutUserInput>;
};
export type ReadingHistoryCreateManyBookInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clientSessionId?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    userId: string;
};
export type ReadingHistoryUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
    user?: Prisma.UserUpdateOneRequiredWithoutReadingHistoryNestedInput;
};
export type ReadingHistoryUncheckedUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReadingHistoryUncheckedUpdateManyWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReadingHistoryCreateManyUserInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clientSessionId?: string | null;
    startDate: Date | string;
    endDate: Date | string;
    readingTimeMs: number;
    scrollPosition: number;
    startProgress: number;
    endProgress: number;
    progressDelta: number;
    bookId: string;
};
export type ReadingHistoryUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
    book?: Prisma.BookUpdateOneRequiredWithoutReadingHistoryNestedInput;
};
export type ReadingHistoryUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReadingHistoryUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clientSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readingTimeMs?: Prisma.IntFieldUpdateOperationsInput | number;
    scrollPosition?: Prisma.IntFieldUpdateOperationsInput | number;
    startProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    endProgress?: Prisma.FloatFieldUpdateOperationsInput | number;
    progressDelta?: Prisma.FloatFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReadingHistorySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    clientSessionId?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    readingTimeMs?: boolean;
    scrollPosition?: boolean;
    startProgress?: boolean;
    endProgress?: boolean;
    progressDelta?: boolean;
    bookId?: boolean;
    userId?: boolean;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["readingHistory"]>;
export type ReadingHistorySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    clientSessionId?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    readingTimeMs?: boolean;
    scrollPosition?: boolean;
    startProgress?: boolean;
    endProgress?: boolean;
    progressDelta?: boolean;
    bookId?: boolean;
    userId?: boolean;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["readingHistory"]>;
export type ReadingHistorySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    clientSessionId?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    readingTimeMs?: boolean;
    scrollPosition?: boolean;
    startProgress?: boolean;
    endProgress?: boolean;
    progressDelta?: boolean;
    bookId?: boolean;
    userId?: boolean;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["readingHistory"]>;
export type ReadingHistorySelectScalar = {
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    clientSessionId?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    readingTimeMs?: boolean;
    scrollPosition?: boolean;
    startProgress?: boolean;
    endProgress?: boolean;
    progressDelta?: boolean;
    bookId?: boolean;
    userId?: boolean;
};
export type ReadingHistoryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "clientSessionId" | "startDate" | "endDate" | "readingTimeMs" | "scrollPosition" | "startProgress" | "endProgress" | "progressDelta" | "bookId" | "userId", ExtArgs["result"]["readingHistory"]>;
export type ReadingHistoryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type ReadingHistoryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type ReadingHistoryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $ReadingHistoryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ReadingHistory";
    objects: {
        book: Prisma.$BookPayload<ExtArgs>;
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        clientSessionId: string | null;
        startDate: Date;
        endDate: Date;
        readingTimeMs: number;
        scrollPosition: number;
        startProgress: number;
        endProgress: number;
        progressDelta: number;
        bookId: string;
        userId: string;
    }, ExtArgs["result"]["readingHistory"]>;
    composites: {};
};
export type ReadingHistoryGetPayload<S extends boolean | null | undefined | ReadingHistoryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload, S>;
export type ReadingHistoryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ReadingHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ReadingHistoryCountAggregateInputType | true;
};
export interface ReadingHistoryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ReadingHistory'];
        meta: {
            name: 'ReadingHistory';
        };
    };
    findUnique<T extends ReadingHistoryFindUniqueArgs>(args: Prisma.SelectSubset<T, ReadingHistoryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ReadingHistoryClient<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ReadingHistoryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ReadingHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ReadingHistoryClient<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ReadingHistoryFindFirstArgs>(args?: Prisma.SelectSubset<T, ReadingHistoryFindFirstArgs<ExtArgs>>): Prisma.Prisma__ReadingHistoryClient<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ReadingHistoryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ReadingHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ReadingHistoryClient<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ReadingHistoryFindManyArgs>(args?: Prisma.SelectSubset<T, ReadingHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ReadingHistoryCreateArgs>(args: Prisma.SelectSubset<T, ReadingHistoryCreateArgs<ExtArgs>>): Prisma.Prisma__ReadingHistoryClient<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ReadingHistoryCreateManyArgs>(args?: Prisma.SelectSubset<T, ReadingHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ReadingHistoryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ReadingHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ReadingHistoryDeleteArgs>(args: Prisma.SelectSubset<T, ReadingHistoryDeleteArgs<ExtArgs>>): Prisma.Prisma__ReadingHistoryClient<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ReadingHistoryUpdateArgs>(args: Prisma.SelectSubset<T, ReadingHistoryUpdateArgs<ExtArgs>>): Prisma.Prisma__ReadingHistoryClient<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ReadingHistoryDeleteManyArgs>(args?: Prisma.SelectSubset<T, ReadingHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ReadingHistoryUpdateManyArgs>(args: Prisma.SelectSubset<T, ReadingHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ReadingHistoryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ReadingHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ReadingHistoryUpsertArgs>(args: Prisma.SelectSubset<T, ReadingHistoryUpsertArgs<ExtArgs>>): Prisma.Prisma__ReadingHistoryClient<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ReadingHistoryCountArgs>(args?: Prisma.Subset<T, ReadingHistoryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ReadingHistoryCountAggregateOutputType> : number>;
    aggregate<T extends ReadingHistoryAggregateArgs>(args: Prisma.Subset<T, ReadingHistoryAggregateArgs>): Prisma.PrismaPromise<GetReadingHistoryAggregateType<T>>;
    groupBy<T extends ReadingHistoryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ReadingHistoryGroupByArgs['orderBy'];
    } : {
        orderBy?: ReadingHistoryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ReadingHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReadingHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ReadingHistoryFieldRefs;
}
export interface Prisma__ReadingHistoryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    book<T extends Prisma.BookDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BookDefaultArgs<ExtArgs>>): Prisma.Prisma__BookClient<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ReadingHistoryFieldRefs {
    readonly id: Prisma.FieldRef<"ReadingHistory", 'String'>;
    readonly createdAt: Prisma.FieldRef<"ReadingHistory", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ReadingHistory", 'DateTime'>;
    readonly clientSessionId: Prisma.FieldRef<"ReadingHistory", 'String'>;
    readonly startDate: Prisma.FieldRef<"ReadingHistory", 'DateTime'>;
    readonly endDate: Prisma.FieldRef<"ReadingHistory", 'DateTime'>;
    readonly readingTimeMs: Prisma.FieldRef<"ReadingHistory", 'Int'>;
    readonly scrollPosition: Prisma.FieldRef<"ReadingHistory", 'Int'>;
    readonly startProgress: Prisma.FieldRef<"ReadingHistory", 'Float'>;
    readonly endProgress: Prisma.FieldRef<"ReadingHistory", 'Float'>;
    readonly progressDelta: Prisma.FieldRef<"ReadingHistory", 'Float'>;
    readonly bookId: Prisma.FieldRef<"ReadingHistory", 'String'>;
    readonly userId: Prisma.FieldRef<"ReadingHistory", 'String'>;
}
export type ReadingHistoryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
    where: Prisma.ReadingHistoryWhereUniqueInput;
};
export type ReadingHistoryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
    where: Prisma.ReadingHistoryWhereUniqueInput;
};
export type ReadingHistoryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
    where?: Prisma.ReadingHistoryWhereInput;
    orderBy?: Prisma.ReadingHistoryOrderByWithRelationInput | Prisma.ReadingHistoryOrderByWithRelationInput[];
    cursor?: Prisma.ReadingHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReadingHistoryScalarFieldEnum | Prisma.ReadingHistoryScalarFieldEnum[];
};
export type ReadingHistoryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
    where?: Prisma.ReadingHistoryWhereInput;
    orderBy?: Prisma.ReadingHistoryOrderByWithRelationInput | Prisma.ReadingHistoryOrderByWithRelationInput[];
    cursor?: Prisma.ReadingHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReadingHistoryScalarFieldEnum | Prisma.ReadingHistoryScalarFieldEnum[];
};
export type ReadingHistoryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
    where?: Prisma.ReadingHistoryWhereInput;
    orderBy?: Prisma.ReadingHistoryOrderByWithRelationInput | Prisma.ReadingHistoryOrderByWithRelationInput[];
    cursor?: Prisma.ReadingHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReadingHistoryScalarFieldEnum | Prisma.ReadingHistoryScalarFieldEnum[];
};
export type ReadingHistoryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReadingHistoryCreateInput, Prisma.ReadingHistoryUncheckedCreateInput>;
};
export type ReadingHistoryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ReadingHistoryCreateManyInput | Prisma.ReadingHistoryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ReadingHistoryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    data: Prisma.ReadingHistoryCreateManyInput | Prisma.ReadingHistoryCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ReadingHistoryIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ReadingHistoryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReadingHistoryUpdateInput, Prisma.ReadingHistoryUncheckedUpdateInput>;
    where: Prisma.ReadingHistoryWhereUniqueInput;
};
export type ReadingHistoryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ReadingHistoryUpdateManyMutationInput, Prisma.ReadingHistoryUncheckedUpdateManyInput>;
    where?: Prisma.ReadingHistoryWhereInput;
    limit?: number;
};
export type ReadingHistoryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReadingHistoryUpdateManyMutationInput, Prisma.ReadingHistoryUncheckedUpdateManyInput>;
    where?: Prisma.ReadingHistoryWhereInput;
    limit?: number;
    include?: Prisma.ReadingHistoryIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ReadingHistoryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
    where: Prisma.ReadingHistoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReadingHistoryCreateInput, Prisma.ReadingHistoryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ReadingHistoryUpdateInput, Prisma.ReadingHistoryUncheckedUpdateInput>;
};
export type ReadingHistoryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
    where: Prisma.ReadingHistoryWhereUniqueInput;
};
export type ReadingHistoryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReadingHistoryWhereInput;
    limit?: number;
};
export type ReadingHistoryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReadingHistorySelect<ExtArgs> | null;
    omit?: Prisma.ReadingHistoryOmit<ExtArgs> | null;
    include?: Prisma.ReadingHistoryInclude<ExtArgs> | null;
};
