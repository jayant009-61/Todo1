import React from 'react';

const List = ({ todo }) => {
  return (
    <table>
      <tbody>
        {todo.map((item, index) => (
          <tr key={index}> 
            <td>{item.task}</td>
            <td>{item.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default List;
