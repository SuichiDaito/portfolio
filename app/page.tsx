import SubmitButton from "@/components/buttons/button-submit";
import IntroduceYourself from "@/components/header-content/introduce-yourself";

export default function Home() {
  return (
    <>
      <header>
        <nav className="w-full p-4 z-20 top-0 start-0 border-b border-default  ">
          <div className="max-w-screen flex flex-wrap items-center mx-auto ">
            <a className="mr-3" href="http://localhost:3000/about">About</a>
            <a className="mr-3" href="http://localhost:3000/contact">Contact</a>
            <a className="mr-3" href="http://localhost:3000/resume">Resume</a>
            <a className="mr-3" href="http://localhost:3000/portfolio">Portfolio</a>
          </div>
        </nav>
      </header>

      <IntroduceYourself></IntroduceYourself>
      <SubmitButton></SubmitButton>
    </>
  );
}
