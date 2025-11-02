import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'
import 'reactjs-popup/dist/index.css'

import './index.css'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]
class Game extends Component {
  state = {
    score: 0,
    isGameInProgress: true,
    playerChoice: 0,
    opponentChoice: 0,
    resultMessage: '',
  }

  playAgain = () => {
    this.setState({isGameInProgress: true})
  }

  getResult = playerChoiceIndex => {
    const newOpponentChoiceIndex = Math.floor(Math.random() * 3)
    if (playerChoiceIndex === newOpponentChoiceIndex) {
      this.setState({
        resultMessage: 'IT IS DRAW',
        isGameInProgress: false,
        playerChoice: playerChoiceIndex,
        opponentChoice: newOpponentChoiceIndex,
      })

      // Check for all "YOU WON" conditions.
    } else if (
      (playerChoiceIndex === 0 && newOpponentChoiceIndex === 1) || // Rock beats Scissors
      (playerChoiceIndex === 1 && newOpponentChoiceIndex === 2) || // Scissors beats Paper
      (playerChoiceIndex === 2 && newOpponentChoiceIndex === 0) // Paper beats Rock
    ) {
      this.setState(prev => ({
        resultMessage: 'YOU WON',
        score: prev.score + 1,
        isGameInProgress: false,
        playerChoice: playerChoiceIndex,
        opponentChoice: newOpponentChoiceIndex,
      }))

      // If it's not a draw and not a win, it's a loss.
    } else {
      this.setState(prev => ({
        resultMessage: 'YOU LOSE',
        score: prev.score - 1,
        isGameInProgress: false,
        playerChoice: playerChoiceIndex,
        opponentChoice: newOpponentChoiceIndex,
      }))
    }
  }

  renderHeader = () => {
    const {score} = this.state
    return (
      <div className="header-container">
        <div className="header-text-container">
          <h1 className="header-text">
            ROCK
            <br />
            PAPER
            <br />
            SCISSORS
          </h1>
        </div>
        <div className="score-container">
          <p className="score-text">Score</p>
          <p className="score-value">{score}</p>
        </div>
      </div>
    )
  }

  renderPlayingView = () => (
    <div className="playing-view-container">
      <ul className="choices-list">
        {choicesList.map((choice, index) => {
          const onChoice = () => {
            this.getResult(index)
          }
          return (
            <li className="choice-item" key={choice.id}>
              <button
                type="button"
                className="choice-button"
                data-testid={`${choice.id.toLowerCase()}Button`}
                onClick={onChoice}
              >
                <img
                  src={choice.imageUrl}
                  alt={choice.id}
                  className="choice-image"
                />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )

  renderGameResultsView = () => {
    const {playerChoice, opponentChoice, resultMessage} = this.state
    const playerChoiceImageUrl = choicesList[playerChoice].imageUrl
    const opponentChoiceImageUrl = choicesList[opponentChoice].imageUrl

    return (
      <div className="results-view-container">
        <div className="choices-container">
          <div className="player-choice-container">
            <p className="player-label">YOU</p>
            <img
              src={playerChoiceImageUrl}
              alt="your choice"
              className="result-choice-image"
            />
          </div>
          <div className="player-choice-container">
            <p className="player-label">OPPONENT</p>
            <img
              src={opponentChoiceImageUrl}
              alt="opponent choice"
              className="result-choice-image"
            />
          </div>
        </div>
        <p className="result-message">{resultMessage}</p>
        <button
          type="button"
          className="play-again-button"
          onClick={this.playAgain}
        >
          PLAY AGAIN
        </button>
      </div>
    )
  }

  render() {
    const {isGameInProgress} = this.state
    return (
      <div className="game-container">
        {this.renderHeader()}
        <div className="game-body-container">
          {isGameInProgress
            ? this.renderPlayingView()
            : this.renderGameResultsView()}
        </div>
        <div className="rules-button-container">
          <Popup
            modal
            trigger={
              <button type="button" className="rules-button">
                RULES
              </button>
            }
            className="popup-content"
          >
            {close => (
              <div className="rules-popup-container">
                <button
                  type="button"
                  className="close-button"
                  onClick={() => close()}
                >
                  <RiCloseLine size={20} />
                </button>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                  className="rules-image"
                />
              </div>
            )}
          </Popup>
        </div>
      </div>
    )
  }
}

export default Game
