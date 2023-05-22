import Table from "components/ui/table/Table";
import { NextPage } from "next";
import React from "react";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

const ListPage: NextPage = () => {
  return (
    <div>
        <Table>
            <thead>
                <tr>
                    <th>Rights</th>
                    <th>Between duration</th>
                    <th>Extra duration</th>
                    <th>Right file</th>
                    <th>Add/remove</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>
                        <select>
                            <option>Reproduction right 1</option>
                            <option>Reproduction right 2</option>
                            <option>Reproduction right 3</option>
                            <option>Reproduction right 4</option>
                        </select>
                    </td>
                    <td>
                        <input type="date" id="start-date" name="start-date" /> ~
                        <input type="date" id="end-date" name="end-date" />
                    </td>
                    <td>
                        <input type="date" id="end-date" name="end-date" />
                    </td>
                    <td>
                        <input disabled type="text" /> 
                        <button>file selection</button>
                    </td>
                    <td className="flex gap-4 justify-start">
                        <AiOutlineMinus />
                        <AiOutlinePlus />
                    </td>
                </tr>
                <tr>
                    <td>Witchy Woman</td>
                    <td>The Eagles</td>
                    <td>1972</td>
                    <td>1972</td>
                    <td>1972</td>
                </tr>
                <tr>
                    <td>Shining Star</td>
                    <td>Earth, Wind, and Fire</td>
                    <td>1975</td>
                    <td>1975</td>
                    <td>1975</td>
                </tr>
                <tr>
                    <td>Shining Star</td>
                    <td>Earth, Wind, and Fire</td>
                    <td>1979</td>
                    <td>1979</td>
                    <td>1979</td>
                </tr>
            </tbody>    
        </Table>
    </div>
  );
};

export default ListPage;
