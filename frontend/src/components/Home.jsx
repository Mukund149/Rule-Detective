import React from 'react'
import './home.css'

const Home = () => {
  return (
    <>
        <div className="main">
            <header>
                <h2>RULE DETECTIVE</h2>
            </header>
            <div className="main_game">
                <div className="game_heading">Ready to play ?</div>
                <div className="difficult_box">
                    <h4>Choose difficulty</h4>
                    <div className="difficulties">
                        <ul>
                            <li>Tier 1</li>
                            <li>Tier 2</li>
                            <li>Tier 3</li>
                            <li>Tier 4</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Home
