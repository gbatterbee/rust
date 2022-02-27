import React from "react";
import MoneyInput from "../../../../mobile/form/MoneyInput";
import OptionsInput from "../../../../mobile/form/OptionsInput";
import TextInput from "../../../../mobile/form/TextInput";
import Stack from "../../../../mobile/layouts/Stack";
import useGetAssetList from "../../queries/useGetAssetList";

export interface TaskFormParams {
  formState: { assetId: number, name: string, cost: number },
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void,
}

export default ({ formState, onChange, }: TaskFormParams) => {
  const { data: { assets } } = useGetAssetList();
  const { assetId, name, cost } = formState;
  return (
    <Stack>
      <OptionsInput id='assetId' label='Asset' options={assets} onChange={onChange} value={assetId} />
      <TextInput id='name' label='Task' onChange={onChange} value={name} />
      <MoneyInput id='cost' label='Cost' onChange={onChange} value={cost.toString()} />
    </Stack>
  );
}
