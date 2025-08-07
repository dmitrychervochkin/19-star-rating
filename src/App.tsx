import { Rating } from "./components";

function App() {
    return (
        <div className="w-full h-screen flex flex-col items-center justify-center gap-5">
            <div className="flex flex-col gap-2">
                10 star dark <Rating count={10} theme="dark" />
            </div>
            <div className="flex flex-col gap-2">
                10 heart dark <Rating icon="heart" count={10} theme="dark" />
            </div>
            <div className="flex flex-col gap-2">
                5 star light <Rating icon="star" />
            </div>
            <div className="flex flex-col gap-2">
                5 heart light <Rating icon="heart" />
            </div>

            <div className="flex flex-col gap-2">
                5 smile dark <Rating icon="smile" theme="dark" />
            </div>
            <div className="flex flex-col gap-2">
                5 smile light <Rating icon="smile" />
            </div>
        </div>
    );
}

export default App;
