
const SingleUserComponent = ({ user, onDelete }) => {
  return (
    <tr>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.phone}</td>
      <td>{user.address}</td>
      <td>
        {/* 4: Delete button for individual user */}
        <button onClick={onDelete} style={{ color: 'red',backgroundColor:'lightgrey' }}>Delete</button>
      </td>
    </tr>
  );
};

export default SingleUserComponent;
