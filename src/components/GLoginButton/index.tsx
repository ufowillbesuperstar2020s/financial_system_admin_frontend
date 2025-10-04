import './index.css';

interface Props {
  onClick?: () => void;
}

const GLoginButton = ({ onClick }: Props) => {
  return (
    <button type="button" className="login-with-google-btn" onClick={onClick}>
      Sign in with Google
    </button>
  );
};

export default GLoginButton;
