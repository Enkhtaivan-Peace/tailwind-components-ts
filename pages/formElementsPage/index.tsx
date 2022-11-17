import Flex from "components/ui/flex/Flex";
import IconInput from "components/ui/input/iconInput/IconInput";
import IconInputUI from "components/ui/input/iconInput/IconInputUI";
import InputUI from "components/ui/input/InputUI";
import Selectbox from "components/ui/selectbox/Selectbox";
import SelectUI from "components/ui/selectbox/SelectUI";
import { Text, Title } from "components/ui/typography/Typography";
import { NextPage } from "next";
import React from "react";
import { AiFillMail, AiOutlineSearch } from "react-icons/ai";

function IconDiv(props: any): JSX.Element {
  return (
    <div className=" flex items-center rounded-sm justify-center bg-slate-300 w-10 h-10">
      {props.icon}
    </div>
  );
}

const FormElementsPage: NextPage = () => {
  const options = [
    { label: "selectLabel1", value: 0 },
    { label: "selectLabel2", value: 1 },
    { label: "selectLabel3", value: 2 },
    { label: "selectLabel4", value: 3 },
    { label: "selectLabel5", value: 4 },
    { label: "selectLabel6", value: 5 },
    { label: "selectLabel7", value: 6 },
    { label: "selectLabel8", value: 7 },
    { label: "selectLabel9", value: 8 },
    { label: "selectLabel10", value: 9 },
    { label: "selectLabel11", value: 10 },
  ];
  return (
    <Flex column gap={5}>
      <Text
        text="primary secondary, warning, danger, info, success, bright, disabled"
        warning
        bold
      />
      <InputUI inputname="username" placeholder="primary input" primary />
      <InputUI inputname="username" placeholder="secondary input" secondary />
      <InputUI inputname="username" placeholder="info input" info />
      <InputUI inputname="username" placeholder="warning input" warning />
      <InputUI inputname="username" placeholder="danger input" danger />
      <InputUI inputname="username" placeholder="success input" success />
      <InputUI inputname="username" placeholder="bright input" bright />
      <InputUI inputname="username" placeholder="disabled input" disabled />
      <InputUI inputname="username" secondary />
      <Title text="Input with Icons :" bold warning />
      <IconInputUI
        inputname="primaryIconInput"
        icon={<IconDiv icon={<AiFillMail />} />}
        end
        primary
        placeholder="end position icon input"
      />
      <IconInputUI
        inputname="secondaryIconInput"
        icon={<AiFillMail />}
        secondary
        placeholder="default position icon input"
      />
      <IconInputUI
        inputname="infoIconInput"
        icon={<IconDiv icon={<AiOutlineSearch />} />}
        info
        end
      />
      <IconInputUI inputname="warningIconInput" icon={<AiFillMail />} warning />

      <Title text="Selectbox : " warning bold />
      <SelectUI
        inputname={"select1"}
        options={options}
        defaultValue={options[0]}
        primary
      />
      <SelectUI
        inputname={"select2"}
        options={options}
        defaultValue={options[0]}
        secondary
      />
    </Flex>
  );
};

export default FormElementsPage;
