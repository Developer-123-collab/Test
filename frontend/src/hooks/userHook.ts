import { useMutation } from "react-query";

import type { CreateUser } from "../api/Api";
import api from "../api/axios";

export const useSignin = () => {
  return useMutation(
    async (request: CreateUser) => await api.users.signin(request),
  );
};
