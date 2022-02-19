import { gql } from "@apollo/client";
import useMutate from "./useMutate";

const ADD_TASK = gql`
mutation AddTask ($newTask: NewTask){
  taskAdd(newTask: $newTask)
}`;

interface addTaskVariables {
  newTask: { assetId: number, cost: number, name: string };
}

interface addTaskResponse {
  taskAdd: number;
}

export default () => useMutate<addTaskVariables, addTaskResponse>(ADD_TASK);
