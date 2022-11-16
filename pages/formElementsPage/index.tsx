import Flex from "components/ui/flex/Flex";
import IconInput from "components/ui/input/iconInput/IconInput";
import IconInputUI from "components/ui/input/iconInput/IconInputUI";
import InputUI from "components/ui/input/InputUI";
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
  return (
    <Flex column gap={5}>
      <Text
        text="primary secondary, warning, danger, info, success, bright, disabled"
        info
        semiBold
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
    </Flex>
  );
};

export default FormElementsPage;
