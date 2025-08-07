import { Angry, Frown, Heart, Laugh, Meh, Smile, Star } from "lucide-react";
import { useState } from "react";

interface RatingProps {
    icon?: "star" | "heart" | "smile";
    count?: number;
    size?: string;
    theme?: "dark" | "light";
}

export const Rating = ({
    icon = "star",
    count = 5,
    size = "30px",
    theme = "light",
}: RatingProps) => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const arr = new Array(count).fill(0);

    const handleClick = (index: number) => {
        setActiveIndex(index);
    };

    const iconClass = (index: number) => {
        const classes = [
            "cursor-pointer",
            "transition-colors",
            theme === "light" ? "text-gray-500" : "text-gray-800",
        ];

        if (icon === "star") {
            if (activeIndex !== null && index <= activeIndex) {
                classes.push("text-yellow-400");
            }
        }
        if (icon === "heart") {
            if (activeIndex !== null && index <= activeIndex) {
                classes.push("text-red-500");
            }
        }

        if (icon === "smile" && activeIndex !== null && index === activeIndex) {
            switch (index) {
                case 0:
                    classes.push("text-red-500");
                    break;
                case 1:
                    classes.push("text-orange-400");
                    break;
                case 2:
                    classes.push("text-yellow-400");
                    break;
                case 3:
                    classes.push("text-lime-400");
                    break;
                case 4:
                    classes.push("text-green-400");
                    break;
            }
        }

        return classes.join(" ");
    };

    return (
        <div className="flex">
            {icon === "star" &&
                arr?.map((_, i) => (
                    <Star
                        className={iconClass(i)}
                        onClick={() => handleClick(i)}
                        key={i}
                        size={size}
                    />
                ))}
            {icon === "heart" &&
                arr?.map((_, i) => (
                    <Heart
                        className={iconClass(i)}
                        onClick={() => handleClick(i)}
                        key={i}
                        size={size}
                    />
                ))}
            {icon === "smile" && (
                <>
                    <Angry
                        className={iconClass(0)}
                        onClick={() => handleClick(0)}
                        size={size}
                    />
                    <Frown
                        className={iconClass(1)}
                        onClick={() => handleClick(1)}
                        size={size}
                    />
                    <Meh
                        className={iconClass(2)}
                        onClick={() => handleClick(2)}
                        size={size}
                    />
                    <Smile
                        className={iconClass(3)}
                        onClick={() => handleClick(3)}
                        size={size}
                    />
                    <Laugh
                        className={iconClass(4)}
                        onClick={() => handleClick(4)}
                        size={size}
                    />
                </>
            )}
        </div>
    );
};
