
interface ErrorPageProps {
  code?: string;
  message?: string;

  isVisible: boolean;
}

const ErrorPage = (props: ErrorPageProps) => {
  return(
    <p>error 404 {props.code},{props.message}</p>
  )
}
export default ErrorPage;
