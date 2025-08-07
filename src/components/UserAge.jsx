import useUserStore from "../store/userStore";

const UserAge = () => {
  const age = useUserStore((state) => state.user.age);
  const setAge = useUserStore((state) => state.setAge);

  return (
    <input
      type="number"
      value={age}
      onChange={(e) => setAge(+e.target.value)}
    />
  );
};

export default UserAge;
