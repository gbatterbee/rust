import React from "react";
import Stack from "../../../mobile/layouts/Stack";
import useAddTask from "../mutations/useAddTask";
import useGetAssetList from "../queries/useGetAssetList";
import { default as FormPage } from "./common/FormPage";

export default () => {
  const [addTask, { data: newTaskId, loading, error }] = useAddTask();

  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log({ target: event.target })
    const formData = new FormData(event.target as HTMLFormElement);
    const { assetId, cost, name } = Object.fromEntries(formData);

    addTask({ newTask: { assetId: Number(assetId), cost: Number(cost), name: name as string } });
  };
  const { data: { assets } } = useGetAssetList();

  if (loading) return <>'Submitting...'</>;
  if (error) return <>`Submission error! ${error.message}`</>;

  return (
    <FormPage title='Add Task' onSubmit={save}>
      <Stack>
        <label htmlFor='assets'>Asset</label>
        <select name='assetId'>
          {assets.map(({ id, name }: { id: number, name: string }) => (
            <option key={id} value={id}>{name}</option>
          ))}
        </select>
        <label htmlFor='assets'>Task</label>
        <input name='name' type='text' required />
        <label htmlFor='assets'>Cost</label>
        <input name='cost' type='number' required />
        <label htmlFor='assets'>Documents</label>
        <input name='file' type='file' multiple />
        <label htmlFor='assets'>Notes</label>
        <textarea name='notes' />
      </Stack>
    </FormPage>
  )
}

    // const reader = new FileReader();
    // reader.addEventListener("load", () => {
    //   console.log(reader.result);
    // }, false);

    // debugger;
    // if (dataObject['file']) {
    //   reader.readAsText(dataObject['file'] as Blob);
    // }

    // alert(JSON.stringify(dataObject));
