import React from "react";

export default function AnimatedBackground() {
    return (
        <div className="background">
            <div className="ball"></div>
            <div className="ball"></div>
            <div className="ball"></div>
            <div className="ball"></div>
            <div className="ball"></div>
            <div className="ball"></div>
            <div className="ball"></div>
            <div className="ball"></div>

            <style>{`

                @keyframes move {
                    100% {
                        transform: translate3d(0,0,1px) rotate(360deg);
                    }
                }


                .background {
                    position: fixed;
                    width: 100vw;
                    height: 100vh;
                    top:0;
                    left:0;
                    background:#faf8f5;
                    overflow:hidden;
                    z-index:0;
                    pointer-events:none;
                }


                .ball {
                    position:absolute;
                    width:20vmin;
                    height:20vmin;
                    border-radius:50%;
                    backface-visibility:hidden;
                    animation:move linear infinite;
                    opacity:0.45;
                }


                /* Your Project Theme Colors */
                .ball:nth-child(odd){
                    color:#8B5E3C;
                }


                .ball:nth-child(even){
                    color:#D8B38A;
                }



                .ball:nth-child(1){
                    top:77%;
                    left:88%;
                    animation-duration:40s;
                    animation-delay:-3s;
                    transform-origin:16vw -2vh;
                    box-shadow:40vmin 0 5.7vmin currentColor;
                }


                .ball:nth-child(2){
                    top:42%;
                    left:2%;
                    animation-duration:53s;
                    animation-delay:-29s;
                    transform-origin:-19vw 21vh;
                    box-shadow:-40vmin 0 5.1vmin currentColor;
                }


                .ball:nth-child(3){
                    top:28%;
                    left:18%;
                    animation-duration:49s;
                    animation-delay:-8s;
                    transform-origin:-22vw 3vh;
                    box-shadow:40vmin 0 5.2vmin currentColor;
                }


                .ball:nth-child(4){
                    top:50%;
                    left:79%;
                    animation-duration:26s;
                    animation-delay:-21s;
                    transform-origin:-17vw -6vh;
                    box-shadow:40vmin 0 5.2vmin currentColor;
                }


                .ball:nth-child(5){
                    top:46%;
                    left:15%;
                    animation-duration:36s;
                    animation-delay:-40s;
                    transform-origin:4vw 0vh;
                    box-shadow:-40vmin 0 5.9vmin currentColor;
                }


                .ball:nth-child(6){
                    top:77%;
                    left:16%;
                    animation-duration:31s;
                    animation-delay:-10s;
                    transform-origin:18vw 4vh;
                    box-shadow:40vmin 0 5.1vmin currentColor;
                }


                .ball:nth-child(7){
                    top:22%;
                    left:17%;
                    animation-duration:55s;
                    animation-delay:-6s;
                    transform-origin:1vw -23vh;
                    box-shadow:-40vmin 0 5.7vmin currentColor;
                }


                .ball:nth-child(8){
                    top:41%;
                    left:47%;
                    animation-duration:43s;
                    animation-delay:-28s;
                    transform-origin:25vw -3vh;
                    box-shadow:40vmin 0 5.1vmin currentColor;
                }

            `}</style>

        </div>
    );
}