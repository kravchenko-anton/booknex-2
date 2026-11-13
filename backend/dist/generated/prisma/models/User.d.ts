import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _avg: UserAvgAggregateOutputType | null;
    _sum: UserSumAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserAvgAggregateOutputType = {
    goalMinutes: number | null;
};
export type UserSumAggregateOutputType = {
    goalMinutes: number | null;
};
export type UserMinAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    email: string | null;
    goalMinutes: number | null;
    socialId: string | null;
    password: string | null;
    authType: $Enums.AuthType | null;
    picture: string | null;
    fullName: string | null;
    location: string | null;
    role: $Enums.Role | null;
};
export type UserMaxAggregateOutputType = {
    id: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    email: string | null;
    goalMinutes: number | null;
    socialId: string | null;
    password: string | null;
    authType: $Enums.AuthType | null;
    picture: string | null;
    fullName: string | null;
    location: string | null;
    role: $Enums.Role | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    createdAt: number;
    updatedAt: number;
    email: number;
    goalMinutes: number;
    socialId: number;
    password: number;
    authType: number;
    picture: number;
    fullName: number;
    location: number;
    role: number;
    _all: number;
};
export type UserAvgAggregateInputType = {
    goalMinutes?: true;
};
export type UserSumAggregateInputType = {
    goalMinutes?: true;
};
export type UserMinAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    email?: true;
    goalMinutes?: true;
    socialId?: true;
    password?: true;
    authType?: true;
    picture?: true;
    fullName?: true;
    location?: true;
    role?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    email?: true;
    goalMinutes?: true;
    socialId?: true;
    password?: true;
    authType?: true;
    picture?: true;
    fullName?: true;
    location?: true;
    role?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    createdAt?: true;
    updatedAt?: true;
    email?: true;
    goalMinutes?: true;
    socialId?: true;
    password?: true;
    authType?: true;
    picture?: true;
    fullName?: true;
    location?: true;
    role?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | UserCountAggregateInputType;
    _avg?: UserAvgAggregateInputType;
    _sum?: UserSumAggregateInputType;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _avg?: UserAvgAggregateInputType;
    _sum?: UserSumAggregateInputType;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    email: string;
    goalMinutes: number;
    socialId: string | null;
    password: string | null;
    authType: $Enums.AuthType;
    picture: string;
    fullName: string;
    location: string;
    role: $Enums.Role;
    _count: UserCountAggregateOutputType | null;
    _avg: UserAvgAggregateOutputType | null;
    _sum: UserSumAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    email?: Prisma.StringFilter<"User"> | string;
    goalMinutes?: Prisma.IntFilter<"User"> | number;
    socialId?: Prisma.StringNullableFilter<"User"> | string | null;
    password?: Prisma.StringNullableFilter<"User"> | string | null;
    authType?: Prisma.EnumAuthTypeFilter<"User"> | $Enums.AuthType;
    picture?: Prisma.StringFilter<"User"> | string;
    fullName?: Prisma.StringFilter<"User"> | string;
    location?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumRoleFilter<"User"> | $Enums.Role;
    selectedGenres?: Prisma.GenreListRelationFilter;
    reactions?: Prisma.ReactionListRelationFilter;
    impressions?: Prisma.ImpressionListRelationFilter;
    savedBooks?: Prisma.BookListRelationFilter;
    finishedBooks?: Prisma.BookListRelationFilter;
    readingBooks?: Prisma.BookListRelationFilter;
    readingHistory?: Prisma.ReadingHistoryListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    goalMinutes?: Prisma.SortOrder;
    socialId?: Prisma.SortOrderInput | Prisma.SortOrder;
    password?: Prisma.SortOrderInput | Prisma.SortOrder;
    authType?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    selectedGenres?: Prisma.GenreOrderByRelationAggregateInput;
    reactions?: Prisma.ReactionOrderByRelationAggregateInput;
    impressions?: Prisma.ImpressionOrderByRelationAggregateInput;
    savedBooks?: Prisma.BookOrderByRelationAggregateInput;
    finishedBooks?: Prisma.BookOrderByRelationAggregateInput;
    readingBooks?: Prisma.BookOrderByRelationAggregateInput;
    readingHistory?: Prisma.ReadingHistoryOrderByRelationAggregateInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    email?: string;
    socialId?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    goalMinutes?: Prisma.IntFilter<"User"> | number;
    password?: Prisma.StringNullableFilter<"User"> | string | null;
    authType?: Prisma.EnumAuthTypeFilter<"User"> | $Enums.AuthType;
    picture?: Prisma.StringFilter<"User"> | string;
    fullName?: Prisma.StringFilter<"User"> | string;
    location?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumRoleFilter<"User"> | $Enums.Role;
    selectedGenres?: Prisma.GenreListRelationFilter;
    reactions?: Prisma.ReactionListRelationFilter;
    impressions?: Prisma.ImpressionListRelationFilter;
    savedBooks?: Prisma.BookListRelationFilter;
    finishedBooks?: Prisma.BookListRelationFilter;
    readingBooks?: Prisma.BookListRelationFilter;
    readingHistory?: Prisma.ReadingHistoryListRelationFilter;
}, "id" | "email" | "socialId">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    goalMinutes?: Prisma.SortOrder;
    socialId?: Prisma.SortOrderInput | Prisma.SortOrder;
    password?: Prisma.SortOrderInput | Prisma.SortOrder;
    authType?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _avg?: Prisma.UserAvgOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
    _sum?: Prisma.UserSumOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"User"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    email?: Prisma.StringWithAggregatesFilter<"User"> | string;
    goalMinutes?: Prisma.IntWithAggregatesFilter<"User"> | number;
    socialId?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    password?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    authType?: Prisma.EnumAuthTypeWithAggregatesFilter<"User"> | $Enums.AuthType;
    picture?: Prisma.StringWithAggregatesFilter<"User"> | string;
    fullName?: Prisma.StringWithAggregatesFilter<"User"> | string;
    location?: Prisma.StringWithAggregatesFilter<"User"> | string;
    role?: Prisma.EnumRoleWithAggregatesFilter<"User"> | $Enums.Role;
};
export type UserCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionUncheckedCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookUncheckedCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedCreateNestedManyWithoutUserInput;
};
export type UserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUncheckedUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUncheckedUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUncheckedUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUncheckedUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateManyInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
};
export type UserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type UserListRelationFilter = {
    every?: Prisma.UserWhereInput;
    some?: Prisma.UserWhereInput;
    none?: Prisma.UserWhereInput;
};
export type UserOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    goalMinutes?: Prisma.SortOrder;
    socialId?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    authType?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
};
export type UserAvgOrderByAggregateInput = {
    goalMinutes?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    goalMinutes?: Prisma.SortOrder;
    socialId?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    authType?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    goalMinutes?: Prisma.SortOrder;
    socialId?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    authType?: Prisma.SortOrder;
    picture?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    location?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
};
export type UserSumOrderByAggregateInput = {
    goalMinutes?: Prisma.SortOrder;
};
export type UserCreateNestedManyWithoutSelectedGenresInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSelectedGenresInput, Prisma.UserUncheckedCreateWithoutSelectedGenresInput> | Prisma.UserCreateWithoutSelectedGenresInput[] | Prisma.UserUncheckedCreateWithoutSelectedGenresInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSelectedGenresInput | Prisma.UserCreateOrConnectWithoutSelectedGenresInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutSelectedGenresInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSelectedGenresInput, Prisma.UserUncheckedCreateWithoutSelectedGenresInput> | Prisma.UserCreateWithoutSelectedGenresInput[] | Prisma.UserUncheckedCreateWithoutSelectedGenresInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSelectedGenresInput | Prisma.UserCreateOrConnectWithoutSelectedGenresInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUpdateManyWithoutSelectedGenresNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSelectedGenresInput, Prisma.UserUncheckedCreateWithoutSelectedGenresInput> | Prisma.UserCreateWithoutSelectedGenresInput[] | Prisma.UserUncheckedCreateWithoutSelectedGenresInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSelectedGenresInput | Prisma.UserCreateOrConnectWithoutSelectedGenresInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutSelectedGenresInput | Prisma.UserUpsertWithWhereUniqueWithoutSelectedGenresInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutSelectedGenresInput | Prisma.UserUpdateWithWhereUniqueWithoutSelectedGenresInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutSelectedGenresInput | Prisma.UserUpdateManyWithWhereWithoutSelectedGenresInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutSelectedGenresNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSelectedGenresInput, Prisma.UserUncheckedCreateWithoutSelectedGenresInput> | Prisma.UserCreateWithoutSelectedGenresInput[] | Prisma.UserUncheckedCreateWithoutSelectedGenresInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSelectedGenresInput | Prisma.UserCreateOrConnectWithoutSelectedGenresInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutSelectedGenresInput | Prisma.UserUpsertWithWhereUniqueWithoutSelectedGenresInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutSelectedGenresInput | Prisma.UserUpdateWithWhereUniqueWithoutSelectedGenresInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutSelectedGenresInput | Prisma.UserUpdateManyWithWhereWithoutSelectedGenresInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserCreateNestedManyWithoutFinishedBooksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFinishedBooksInput, Prisma.UserUncheckedCreateWithoutFinishedBooksInput> | Prisma.UserCreateWithoutFinishedBooksInput[] | Prisma.UserUncheckedCreateWithoutFinishedBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFinishedBooksInput | Prisma.UserCreateOrConnectWithoutFinishedBooksInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserCreateNestedManyWithoutSavedBooksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSavedBooksInput, Prisma.UserUncheckedCreateWithoutSavedBooksInput> | Prisma.UserCreateWithoutSavedBooksInput[] | Prisma.UserUncheckedCreateWithoutSavedBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSavedBooksInput | Prisma.UserCreateOrConnectWithoutSavedBooksInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserCreateNestedManyWithoutReadingBooksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReadingBooksInput, Prisma.UserUncheckedCreateWithoutReadingBooksInput> | Prisma.UserCreateWithoutReadingBooksInput[] | Prisma.UserUncheckedCreateWithoutReadingBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReadingBooksInput | Prisma.UserCreateOrConnectWithoutReadingBooksInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutFinishedBooksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFinishedBooksInput, Prisma.UserUncheckedCreateWithoutFinishedBooksInput> | Prisma.UserCreateWithoutFinishedBooksInput[] | Prisma.UserUncheckedCreateWithoutFinishedBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFinishedBooksInput | Prisma.UserCreateOrConnectWithoutFinishedBooksInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutSavedBooksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSavedBooksInput, Prisma.UserUncheckedCreateWithoutSavedBooksInput> | Prisma.UserCreateWithoutSavedBooksInput[] | Prisma.UserUncheckedCreateWithoutSavedBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSavedBooksInput | Prisma.UserCreateOrConnectWithoutSavedBooksInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUncheckedCreateNestedManyWithoutReadingBooksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReadingBooksInput, Prisma.UserUncheckedCreateWithoutReadingBooksInput> | Prisma.UserCreateWithoutReadingBooksInput[] | Prisma.UserUncheckedCreateWithoutReadingBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReadingBooksInput | Prisma.UserCreateOrConnectWithoutReadingBooksInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
};
export type UserUpdateManyWithoutFinishedBooksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFinishedBooksInput, Prisma.UserUncheckedCreateWithoutFinishedBooksInput> | Prisma.UserCreateWithoutFinishedBooksInput[] | Prisma.UserUncheckedCreateWithoutFinishedBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFinishedBooksInput | Prisma.UserCreateOrConnectWithoutFinishedBooksInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutFinishedBooksInput | Prisma.UserUpsertWithWhereUniqueWithoutFinishedBooksInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutFinishedBooksInput | Prisma.UserUpdateWithWhereUniqueWithoutFinishedBooksInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutFinishedBooksInput | Prisma.UserUpdateManyWithWhereWithoutFinishedBooksInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUpdateManyWithoutSavedBooksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSavedBooksInput, Prisma.UserUncheckedCreateWithoutSavedBooksInput> | Prisma.UserCreateWithoutSavedBooksInput[] | Prisma.UserUncheckedCreateWithoutSavedBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSavedBooksInput | Prisma.UserCreateOrConnectWithoutSavedBooksInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutSavedBooksInput | Prisma.UserUpsertWithWhereUniqueWithoutSavedBooksInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutSavedBooksInput | Prisma.UserUpdateWithWhereUniqueWithoutSavedBooksInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutSavedBooksInput | Prisma.UserUpdateManyWithWhereWithoutSavedBooksInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUpdateManyWithoutReadingBooksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReadingBooksInput, Prisma.UserUncheckedCreateWithoutReadingBooksInput> | Prisma.UserCreateWithoutReadingBooksInput[] | Prisma.UserUncheckedCreateWithoutReadingBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReadingBooksInput | Prisma.UserCreateOrConnectWithoutReadingBooksInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutReadingBooksInput | Prisma.UserUpsertWithWhereUniqueWithoutReadingBooksInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutReadingBooksInput | Prisma.UserUpdateWithWhereUniqueWithoutReadingBooksInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutReadingBooksInput | Prisma.UserUpdateManyWithWhereWithoutReadingBooksInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutFinishedBooksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFinishedBooksInput, Prisma.UserUncheckedCreateWithoutFinishedBooksInput> | Prisma.UserCreateWithoutFinishedBooksInput[] | Prisma.UserUncheckedCreateWithoutFinishedBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFinishedBooksInput | Prisma.UserCreateOrConnectWithoutFinishedBooksInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutFinishedBooksInput | Prisma.UserUpsertWithWhereUniqueWithoutFinishedBooksInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutFinishedBooksInput | Prisma.UserUpdateWithWhereUniqueWithoutFinishedBooksInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutFinishedBooksInput | Prisma.UserUpdateManyWithWhereWithoutFinishedBooksInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutSavedBooksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSavedBooksInput, Prisma.UserUncheckedCreateWithoutSavedBooksInput> | Prisma.UserCreateWithoutSavedBooksInput[] | Prisma.UserUncheckedCreateWithoutSavedBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSavedBooksInput | Prisma.UserCreateOrConnectWithoutSavedBooksInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutSavedBooksInput | Prisma.UserUpsertWithWhereUniqueWithoutSavedBooksInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutSavedBooksInput | Prisma.UserUpdateWithWhereUniqueWithoutSavedBooksInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutSavedBooksInput | Prisma.UserUpdateManyWithWhereWithoutSavedBooksInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserUncheckedUpdateManyWithoutReadingBooksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReadingBooksInput, Prisma.UserUncheckedCreateWithoutReadingBooksInput> | Prisma.UserCreateWithoutReadingBooksInput[] | Prisma.UserUncheckedCreateWithoutReadingBooksInput[];
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReadingBooksInput | Prisma.UserCreateOrConnectWithoutReadingBooksInput[];
    upsert?: Prisma.UserUpsertWithWhereUniqueWithoutReadingBooksInput | Prisma.UserUpsertWithWhereUniqueWithoutReadingBooksInput[];
    set?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    disconnect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    delete?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    connect?: Prisma.UserWhereUniqueInput | Prisma.UserWhereUniqueInput[];
    update?: Prisma.UserUpdateWithWhereUniqueWithoutReadingBooksInput | Prisma.UserUpdateWithWhereUniqueWithoutReadingBooksInput[];
    updateMany?: Prisma.UserUpdateManyWithWhereWithoutReadingBooksInput | Prisma.UserUpdateManyWithWhereWithoutReadingBooksInput[];
    deleteMany?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
};
export type UserCreateNestedOneWithoutReactionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReactionsInput, Prisma.UserUncheckedCreateWithoutReactionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReactionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutReactionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReactionsInput, Prisma.UserUncheckedCreateWithoutReactionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReactionsInput;
    upsert?: Prisma.UserUpsertWithoutReactionsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutReactionsInput, Prisma.UserUpdateWithoutReactionsInput>, Prisma.UserUncheckedUpdateWithoutReactionsInput>;
};
export type EnumAuthTypeFieldUpdateOperationsInput = {
    set?: $Enums.AuthType;
};
export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role;
};
export type UserCreateNestedOneWithoutReadingHistoryInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReadingHistoryInput, Prisma.UserUncheckedCreateWithoutReadingHistoryInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReadingHistoryInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutReadingHistoryNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReadingHistoryInput, Prisma.UserUncheckedCreateWithoutReadingHistoryInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReadingHistoryInput;
    upsert?: Prisma.UserUpsertWithoutReadingHistoryInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutReadingHistoryInput, Prisma.UserUpdateWithoutReadingHistoryInput>, Prisma.UserUncheckedUpdateWithoutReadingHistoryInput>;
};
export type UserCreateNestedOneWithoutImpressionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutImpressionsInput, Prisma.UserUncheckedCreateWithoutImpressionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutImpressionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutImpressionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutImpressionsInput, Prisma.UserUncheckedCreateWithoutImpressionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutImpressionsInput;
    upsert?: Prisma.UserUpsertWithoutImpressionsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutImpressionsInput, Prisma.UserUpdateWithoutImpressionsInput>, Prisma.UserUncheckedUpdateWithoutImpressionsInput>;
};
export type UserCreateWithoutSelectedGenresInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutSelectedGenresInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionUncheckedCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookUncheckedCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutSelectedGenresInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSelectedGenresInput, Prisma.UserUncheckedCreateWithoutSelectedGenresInput>;
};
export type UserUpsertWithWhereUniqueWithoutSelectedGenresInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutSelectedGenresInput, Prisma.UserUncheckedUpdateWithoutSelectedGenresInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSelectedGenresInput, Prisma.UserUncheckedCreateWithoutSelectedGenresInput>;
};
export type UserUpdateWithWhereUniqueWithoutSelectedGenresInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSelectedGenresInput, Prisma.UserUncheckedUpdateWithoutSelectedGenresInput>;
};
export type UserUpdateManyWithWhereWithoutSelectedGenresInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutSelectedGenresInput>;
};
export type UserScalarWhereInput = {
    AND?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
    OR?: Prisma.UserScalarWhereInput[];
    NOT?: Prisma.UserScalarWhereInput | Prisma.UserScalarWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    email?: Prisma.StringFilter<"User"> | string;
    goalMinutes?: Prisma.IntFilter<"User"> | number;
    socialId?: Prisma.StringNullableFilter<"User"> | string | null;
    password?: Prisma.StringNullableFilter<"User"> | string | null;
    authType?: Prisma.EnumAuthTypeFilter<"User"> | $Enums.AuthType;
    picture?: Prisma.StringFilter<"User"> | string;
    fullName?: Prisma.StringFilter<"User"> | string;
    location?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumRoleFilter<"User"> | $Enums.Role;
};
export type UserCreateWithoutFinishedBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookCreateNestedManyWithoutSavedByInput;
    readingBooks?: Prisma.BookCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutFinishedBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionUncheckedCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutSavedByInput;
    readingBooks?: Prisma.BookUncheckedCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutFinishedBooksInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutFinishedBooksInput, Prisma.UserUncheckedCreateWithoutFinishedBooksInput>;
};
export type UserCreateWithoutSavedBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionCreateNestedManyWithoutUserInput;
    finishedBooks?: Prisma.BookCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutSavedBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionUncheckedCreateNestedManyWithoutUserInput;
    finishedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookUncheckedCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutSavedBooksInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSavedBooksInput, Prisma.UserUncheckedCreateWithoutSavedBooksInput>;
};
export type UserCreateWithoutReadingBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookCreateNestedManyWithoutFinishedByInput;
    readingHistory?: Prisma.ReadingHistoryCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutReadingBooksInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionUncheckedCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutFinishedByInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutReadingBooksInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutReadingBooksInput, Prisma.UserUncheckedCreateWithoutReadingBooksInput>;
};
export type UserUpsertWithWhereUniqueWithoutFinishedBooksInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutFinishedBooksInput, Prisma.UserUncheckedUpdateWithoutFinishedBooksInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutFinishedBooksInput, Prisma.UserUncheckedCreateWithoutFinishedBooksInput>;
};
export type UserUpdateWithWhereUniqueWithoutFinishedBooksInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutFinishedBooksInput, Prisma.UserUncheckedUpdateWithoutFinishedBooksInput>;
};
export type UserUpdateManyWithWhereWithoutFinishedBooksInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutFinishedBooksInput>;
};
export type UserUpsertWithWhereUniqueWithoutSavedBooksInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutSavedBooksInput, Prisma.UserUncheckedUpdateWithoutSavedBooksInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSavedBooksInput, Prisma.UserUncheckedCreateWithoutSavedBooksInput>;
};
export type UserUpdateWithWhereUniqueWithoutSavedBooksInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSavedBooksInput, Prisma.UserUncheckedUpdateWithoutSavedBooksInput>;
};
export type UserUpdateManyWithWhereWithoutSavedBooksInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutSavedBooksInput>;
};
export type UserUpsertWithWhereUniqueWithoutReadingBooksInput = {
    where: Prisma.UserWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserUpdateWithoutReadingBooksInput, Prisma.UserUncheckedUpdateWithoutReadingBooksInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutReadingBooksInput, Prisma.UserUncheckedCreateWithoutReadingBooksInput>;
};
export type UserUpdateWithWhereUniqueWithoutReadingBooksInput = {
    where: Prisma.UserWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutReadingBooksInput, Prisma.UserUncheckedUpdateWithoutReadingBooksInput>;
};
export type UserUpdateManyWithWhereWithoutReadingBooksInput = {
    where: Prisma.UserScalarWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyWithoutReadingBooksInput>;
};
export type UserCreateWithoutReactionsInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreCreateNestedManyWithoutUsersInput;
    impressions?: Prisma.ImpressionCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutReactionsInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedCreateNestedManyWithoutUsersInput;
    impressions?: Prisma.ImpressionUncheckedCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookUncheckedCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutReactionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutReactionsInput, Prisma.UserUncheckedCreateWithoutReactionsInput>;
};
export type UserUpsertWithoutReactionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutReactionsInput, Prisma.UserUncheckedUpdateWithoutReactionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutReactionsInput, Prisma.UserUncheckedCreateWithoutReactionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutReactionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutReactionsInput, Prisma.UserUncheckedUpdateWithoutReactionsInput>;
};
export type UserUpdateWithoutReactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUpdateManyWithoutUsersNestedInput;
    impressions?: Prisma.ImpressionUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutReactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedUpdateManyWithoutUsersNestedInput;
    impressions?: Prisma.ImpressionUncheckedUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUncheckedUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUncheckedUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUncheckedUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutReadingHistoryInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookCreateNestedManyWithoutReadingByInput;
};
export type UserUncheckedCreateWithoutReadingHistoryInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    impressions?: Prisma.ImpressionUncheckedCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookUncheckedCreateNestedManyWithoutReadingByInput;
};
export type UserCreateOrConnectWithoutReadingHistoryInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutReadingHistoryInput, Prisma.UserUncheckedCreateWithoutReadingHistoryInput>;
};
export type UserUpsertWithoutReadingHistoryInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutReadingHistoryInput, Prisma.UserUncheckedUpdateWithoutReadingHistoryInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutReadingHistoryInput, Prisma.UserUncheckedCreateWithoutReadingHistoryInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutReadingHistoryInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutReadingHistoryInput, Prisma.UserUncheckedUpdateWithoutReadingHistoryInput>;
};
export type UserUpdateWithoutReadingHistoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUpdateManyWithoutReadingByNestedInput;
};
export type UserUncheckedUpdateWithoutReadingHistoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUncheckedUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUncheckedUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUncheckedUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUncheckedUpdateManyWithoutReadingByNestedInput;
};
export type UserCreateWithoutImpressionsInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutImpressionsInput = {
    id?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    email: string;
    goalMinutes?: number;
    socialId?: string | null;
    password?: string | null;
    authType?: $Enums.AuthType;
    picture?: string;
    fullName?: string;
    location?: string;
    role?: $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedCreateNestedManyWithoutUsersInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    savedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutSavedByInput;
    finishedBooks?: Prisma.BookUncheckedCreateNestedManyWithoutFinishedByInput;
    readingBooks?: Prisma.BookUncheckedCreateNestedManyWithoutReadingByInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutImpressionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutImpressionsInput, Prisma.UserUncheckedCreateWithoutImpressionsInput>;
};
export type UserUpsertWithoutImpressionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutImpressionsInput, Prisma.UserUncheckedUpdateWithoutImpressionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutImpressionsInput, Prisma.UserUncheckedCreateWithoutImpressionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutImpressionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutImpressionsInput, Prisma.UserUncheckedUpdateWithoutImpressionsInput>;
};
export type UserUpdateWithoutImpressionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutImpressionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUncheckedUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUncheckedUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUncheckedUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUpdateWithoutSelectedGenresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutSelectedGenresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUncheckedUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUncheckedUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUncheckedUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUncheckedUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutSelectedGenresInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type UserUpdateWithoutFinishedBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUpdateManyWithoutSavedByNestedInput;
    readingBooks?: Prisma.BookUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutFinishedBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUncheckedUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUncheckedUpdateManyWithoutSavedByNestedInput;
    readingBooks?: Prisma.BookUncheckedUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutFinishedBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type UserUpdateWithoutSavedBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUpdateManyWithoutUserNestedInput;
    finishedBooks?: Prisma.BookUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutSavedBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUncheckedUpdateManyWithoutUserNestedInput;
    finishedBooks?: Prisma.BookUncheckedUpdateManyWithoutFinishedByNestedInput;
    readingBooks?: Prisma.BookUncheckedUpdateManyWithoutReadingByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutSavedBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type UserUpdateWithoutReadingBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUpdateManyWithoutFinishedByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutReadingBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
    selectedGenres?: Prisma.GenreUncheckedUpdateManyWithoutUsersNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    impressions?: Prisma.ImpressionUncheckedUpdateManyWithoutUserNestedInput;
    savedBooks?: Prisma.BookUncheckedUpdateManyWithoutSavedByNestedInput;
    finishedBooks?: Prisma.BookUncheckedUpdateManyWithoutFinishedByNestedInput;
    readingHistory?: Prisma.ReadingHistoryUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateManyWithoutReadingBooksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    goalMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    socialId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    authType?: Prisma.EnumAuthTypeFieldUpdateOperationsInput | $Enums.AuthType;
    picture?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    location?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumRoleFieldUpdateOperationsInput | $Enums.Role;
};
export type UserCountOutputType = {
    selectedGenres: number;
    reactions: number;
    impressions: number;
    savedBooks: number;
    finishedBooks: number;
    readingBooks: number;
    readingHistory: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    selectedGenres?: boolean | UserCountOutputTypeCountSelectedGenresArgs;
    reactions?: boolean | UserCountOutputTypeCountReactionsArgs;
    impressions?: boolean | UserCountOutputTypeCountImpressionsArgs;
    savedBooks?: boolean | UserCountOutputTypeCountSavedBooksArgs;
    finishedBooks?: boolean | UserCountOutputTypeCountFinishedBooksArgs;
    readingBooks?: boolean | UserCountOutputTypeCountReadingBooksArgs;
    readingHistory?: boolean | UserCountOutputTypeCountReadingHistoryArgs;
};
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
export type UserCountOutputTypeCountSelectedGenresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GenreWhereInput;
};
export type UserCountOutputTypeCountReactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReactionWhereInput;
};
export type UserCountOutputTypeCountImpressionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ImpressionWhereInput;
};
export type UserCountOutputTypeCountSavedBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookWhereInput;
};
export type UserCountOutputTypeCountFinishedBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookWhereInput;
};
export type UserCountOutputTypeCountReadingBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookWhereInput;
};
export type UserCountOutputTypeCountReadingHistoryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReadingHistoryWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    email?: boolean;
    goalMinutes?: boolean;
    socialId?: boolean;
    password?: boolean;
    authType?: boolean;
    picture?: boolean;
    fullName?: boolean;
    location?: boolean;
    role?: boolean;
    selectedGenres?: boolean | Prisma.User$selectedGenresArgs<ExtArgs>;
    reactions?: boolean | Prisma.User$reactionsArgs<ExtArgs>;
    impressions?: boolean | Prisma.User$impressionsArgs<ExtArgs>;
    savedBooks?: boolean | Prisma.User$savedBooksArgs<ExtArgs>;
    finishedBooks?: boolean | Prisma.User$finishedBooksArgs<ExtArgs>;
    readingBooks?: boolean | Prisma.User$readingBooksArgs<ExtArgs>;
    readingHistory?: boolean | Prisma.User$readingHistoryArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    email?: boolean;
    goalMinutes?: boolean;
    socialId?: boolean;
    password?: boolean;
    authType?: boolean;
    picture?: boolean;
    fullName?: boolean;
    location?: boolean;
    role?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    email?: boolean;
    goalMinutes?: boolean;
    socialId?: boolean;
    password?: boolean;
    authType?: boolean;
    picture?: boolean;
    fullName?: boolean;
    location?: boolean;
    role?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    email?: boolean;
    goalMinutes?: boolean;
    socialId?: boolean;
    password?: boolean;
    authType?: boolean;
    picture?: boolean;
    fullName?: boolean;
    location?: boolean;
    role?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "email" | "goalMinutes" | "socialId" | "password" | "authType" | "picture" | "fullName" | "location" | "role", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    selectedGenres?: boolean | Prisma.User$selectedGenresArgs<ExtArgs>;
    reactions?: boolean | Prisma.User$reactionsArgs<ExtArgs>;
    impressions?: boolean | Prisma.User$impressionsArgs<ExtArgs>;
    savedBooks?: boolean | Prisma.User$savedBooksArgs<ExtArgs>;
    finishedBooks?: boolean | Prisma.User$finishedBooksArgs<ExtArgs>;
    readingBooks?: boolean | Prisma.User$readingBooksArgs<ExtArgs>;
    readingHistory?: boolean | Prisma.User$readingHistoryArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type UserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        selectedGenres: Prisma.$GenrePayload<ExtArgs>[];
        reactions: Prisma.$ReactionPayload<ExtArgs>[];
        impressions: Prisma.$ImpressionPayload<ExtArgs>[];
        savedBooks: Prisma.$BookPayload<ExtArgs>[];
        finishedBooks: Prisma.$BookPayload<ExtArgs>[];
        readingBooks: Prisma.$BookPayload<ExtArgs>[];
        readingHistory: Prisma.$ReadingHistoryPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        goalMinutes: number;
        socialId: string | null;
        password: string | null;
        authType: $Enums.AuthType;
        picture: string;
        fullName: string;
        location: string;
        role: $Enums.Role;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: UserFieldRefs;
}
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    selectedGenres<T extends Prisma.User$selectedGenresArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$selectedGenresArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GenrePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reactions<T extends Prisma.User$reactionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$reactionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    impressions<T extends Prisma.User$impressionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$impressionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ImpressionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    savedBooks<T extends Prisma.User$savedBooksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$savedBooksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    finishedBooks<T extends Prisma.User$finishedBooksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$finishedBooksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    readingBooks<T extends Prisma.User$readingBooksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$readingBooksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    readingHistory<T extends Prisma.User$readingHistoryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$readingHistoryArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReadingHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'String'>;
    readonly createdAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly email: Prisma.FieldRef<"User", 'String'>;
    readonly goalMinutes: Prisma.FieldRef<"User", 'Int'>;
    readonly socialId: Prisma.FieldRef<"User", 'String'>;
    readonly password: Prisma.FieldRef<"User", 'String'>;
    readonly authType: Prisma.FieldRef<"User", 'AuthType'>;
    readonly picture: Prisma.FieldRef<"User", 'String'>;
    readonly fullName: Prisma.FieldRef<"User", 'String'>;
    readonly location: Prisma.FieldRef<"User", 'String'>;
    readonly role: Prisma.FieldRef<"User", 'Role'>;
}
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    where: Prisma.UserWhereUniqueInput;
};
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type User$selectedGenresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$reactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$impressionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$savedBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$finishedBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$readingBooksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type User$readingHistoryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
};
