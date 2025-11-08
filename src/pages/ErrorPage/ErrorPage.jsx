import Lottie from "lottie-react";
import React from "react";
import pageNotFound from "../../Animation/404.json";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
const ErrorPage = () => {
  return (
    <div>
      <Header />
      <title>Page not found || 404</title>
      <div className="flex flex-col justify-center items-center min-h-screen w-10/12 mx-auto">
        <Lottie animationData={pageNotFound} />
      </div>
      <Footer />
    </div>
  );
};

export default ErrorPage;
