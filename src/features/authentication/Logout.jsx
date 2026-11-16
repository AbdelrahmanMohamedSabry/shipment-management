import { HiArrowRightOnRectangle } from "react-icons/hi2";
import ButtonIcon from "../../components/ui/ButtonIcon";
import { useLogout } from "./useLogout";
import SpinnerMini from "../../components/ui/SpinnerMini";
function Logout() {
  const { isLoading, logout } = useLogout();
  function handleLogout(e) {
    e.preventDefault();
    logout();
  }
  return (
    <ButtonIcon onClick={handleLogout} disabled={isLoading}>
      {isLoading ? <SpinnerMini /> : <HiArrowRightOnRectangle />}{" "}
    </ButtonIcon>
  );
}

export default Logout;
