<template>
  <div class="checkers-container">
    <!-- Game Header -->
    <div class="game-header animated">
      <div class="score-panel">
        <div class="player-score red-score">
          <span class="score-label">You (Red)</span>
          <span class="score-value">{{ capturedByPlayer }}</span>
        </div>
        <div class="vs-divider">VS</div>
        <div class="player-score black-score">
          <span class="score-label">AI (Black)</span>
          <span class="score-value">{{ capturedByAI }}</span>
        </div>
      </div>
    </div>

    <!-- Difficulty Selection -->
    <div class="difficulty-selector animated" v-if="!gameStarted">
      <h3>Select Difficulty</h3>
      <div class="difficulty-buttons">
        <div 
          v-for="level in difficultyLevels" 
          :key="level.name"
          :class="['diff-btn', { active: difficulty === level.name }]"
          @click="setDifficulty(level.name)"
        >
          {{ level.label }}
        </div>
      </div>
      <div class="start-btn" @click="startGame">Start Game</div>
    </div>

    <!-- Game Board -->
    <div class="checkers-board animated" v-if="gameStarted">
      <div v-for="row in 8" :key="row-1" class="row">
        <div v-for="col in 8" :key="col-1" 
             :class="getCellClasses(row-1, col-1)"
             @click="handleCellClick(row-1, col-1)">
          <div v-if="board[row-1][col-1]" 
               :class="getPieceClasses(row-1, col-1)">
            <span v-if="board[row-1][col-1].isKing" class="king-crown">♔</span>
          </div>
          <!-- Move indicator dot -->
          <div v-if="isValidMoveTarget(row-1, col-1)" class="move-indicator"></div>
          <!-- Capture indicator -->
          <div v-if="isCaptureTarget(row-1, col-1)" class="capture-indicator"></div>
        </div>
      </div>
    </div>

    <!-- Game Status -->
    <div v-if="gameStarted" class="game-status">
      <div :class="['status', currentPlayer]">
        <span v-if="!gameOver">
          {{ currentPlayer === 'red' ? 'Your Turn' : 'AI Thinking...' }}
          <span v-if="isThinking" class="thinking-dots">...</span>
        </span>
        <span v-else class="winner-text">{{ winnerMessage }}</span>
      </div>
      
      <!-- Chain capture indicator -->
      <div v-if="mustContinueCapture" class="chain-capture-alert">
        ⚡ Chain capture! You must continue jumping!
      </div>
      
      <!-- Forced capture warning -->
      <div v-if="hasForceCapture && !mustContinueCapture && currentPlayer === 'red'" class="force-capture-alert">
        ⚠️ You must capture an opponent's piece!
      </div>
    </div>

    <!-- Move History Panel -->
    <div v-if="gameStarted && moveHistory.length > 0" class="move-history">
      <h4>Move History</h4>
      <div class="history-list">
        <div v-for="(move, index) in moveHistory.slice(-6)" :key="index" class="history-item">
          {{ move.player === 'red' ? '🔴' : '⚫' }} 
          {{ formatMove(move) }}
          <span v-if="move.captured" class="capture-badge">×</span>
        </div>
      </div>
    </div>

    <!-- Game Controls -->
    <div class="controls animated" v-if="gameStarted">
      <div class="button" @click="undoMove" :class="{ disabled: !canUndo }">
        ↩ Undo
      </div>
      <div class="button hint-btn" @click="showHint" :class="{ disabled: currentPlayer !== 'red' || hintsRemaining <= 0 }">
        💡 Hint ({{ hintsRemaining }})
      </div>
      <div class="button" @click="resetGame">🔄 New Game</div>
      <div class="button" @click="goBack">← Back</div>
    </div>

    <!-- Game Stats -->
    <div v-if="gameStarted" class="game-stats">
      <div class="stat-item">
        <span class="stat-label">Moves</span>
        <span class="stat-value">{{ totalMoves }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Your Kings</span>
        <span class="stat-value">{{ playerKings }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">AI Kings</span>
        <span class="stat-value">{{ aiKings }}</span>
      </div>
    </div>

    <!-- AI Thinking Overlay -->
    <div v-if="isThinking" class="thinking-overlay">
      <div class="thinking-spinner"></div>
      <span>AI is thinking...</span>
    </div>

    <!-- Game Over Modal -->
    <div v-if="gameOver" class="game-over-modal">
      <div class="modal-content">
        <h2>{{ winner === 'red' ? '🎉 You Win!' : '😔 AI Wins!' }}</h2>
        <p>{{ gameOverReason }}</p>
        <div class="modal-stats">
          <p>Total Moves: {{ totalMoves }}</p>
          <p>Pieces Captured: {{ capturedByPlayer + capturedByAI }}</p>
        </div>
        <div class="modal-buttons">
          <div class="button" @click="resetGame">Play Again</div>
          <div class="button" @click="goBack">Exit</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      board: this.initializeBoard(),
      currentPlayer: 'red',
      selectedPiece: null,
      aiPlayer: 'black',
      gameStarted: false,
      gameOver: false,
      winner: null,
      gameOverReason: '',
      isThinking: false,
      
      // Difficulty settings
      difficulty: 'medium',
      difficultyLevels: [
        { name: 'easy', label: 'Easy', depth: 2, randomness: 0.3 },
        { name: 'medium', label: 'Medium', depth: 4, randomness: 0.1 },
        { name: 'hard', label: 'Hard', depth: 6, randomness: 0.001 },
        { name: 'expert', label: 'Expert', depth: 8, randomness: 0.0001 }
      ],
      
      // Game stats
      capturedByPlayer: 0,
      capturedByAI: 0,
      totalMoves: 0,
      moveHistory: [],
      boardHistory: [],
      hintsRemaining: 3,
      hintMove: null,
      
      // Multi-jump tracking
      mustContinueCapture: false,
      chainCapturePiece: null,
      
      // Valid moves cache
      validMovesCache: [],
      captureMovesCache: [],
      
      // Transposition table for AI
      transpositionTable: new Map(),
      
      // Position repetition tracking
      positionHistory: new Map(),
      
      // Opening book for early game
      openingBook: this.initializeOpeningBook()
    };
  },
  
  computed: {
    playerKings() {
      return this.countKings('red');
    },
    aiKings() {
      return this.countKings('black');
    },
    hasForceCapture() {
      if (this.currentPlayer !== 'red') return false;
      return this.getAllCaptureMovesForPlayer(this.board, 'red').length > 0;
    },
    canUndo() {
      return this.boardHistory.length > 0 && this.currentPlayer === 'red' && !this.isThinking;
    },
    winnerMessage() {
      if (this.winner === 'red') return '🎉 Congratulations! You Win!';
      if (this.winner === 'black') return '😔 AI Wins! Better luck next time!';
      return '🤝 It\'s a Draw!';
    }
  },
  
  methods: {
    initializeBoard() {
      const board = Array(8).fill(null).map(() => Array(8).fill(null));
      
      // Place black pieces (AI) at top
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 8; col++) {
          if ((row + col) % 2 !== 0) {
            board[row][col] = { color: 'black', isKing: false, id: `b${row}${col}` };
          }
        }
      }
      
      // Place red pieces (Player) at bottom
      for (let row = 5; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          if ((row + col) % 2 !== 0) {
            board[row][col] = { color: 'red', isKing: false, id: `r${row}${col}` };
          }
        }
      }
      
      return board;
    },
    
    initializeOpeningBook() {
      // Common strong opening moves for checkers
      return {
        'initial': [
          { from: { row: 5, col: 0 }, to: { row: 4, col: 1 } },
          { from: { row: 5, col: 2 }, to: { row: 4, col: 3 } },
          { from: { row: 5, col: 4 }, to: { row: 4, col: 5 } },
          { from: { row: 5, col: 6 }, to: { row: 4, col: 5 } }
        ]
      };
    },
    
    setDifficulty(level) {
      this.difficulty = level;
    },
    
    startGame() {
      this.gameStarted = true;
      this.updateValidMovesCache();
      setTimeout(() => {
        document.querySelector('.checkers-board')?.classList.add('fade-in');
        document.querySelector('.controls')?.classList.add('fade-in');
      }, 100);
    },
    
    getCellClasses(row, col) {
      const classes = ['cell'];
      classes.push((row + col) % 2 === 0 ? 'light' : 'dark');
      
      if (this.isSelected(row, col)) classes.push('selected');
      if (this.isLastMove(row, col)) classes.push('last-move');
      if (this.isHintCell(row, col)) classes.push('hint-cell');
      if (this.chainCapturePiece && 
          this.chainCapturePiece.row === row && 
          this.chainCapturePiece.col === col) {
        classes.push('chain-piece');
      }
      
      return classes;
    },
    
    getPieceClasses(row, col) {
      const piece = this.board[row][col];
      if (!piece) return [];
      
      const classes = ['piece', piece.color];
      if (piece.isKing) classes.push('king');
      if (this.isSelected(row, col)) classes.push('selected-piece');
      if (this.canPieceCapture(row, col) && piece.color === this.currentPlayer) {
        classes.push('can-capture');
      }
      
      return classes;
    },
    
    isSelected(row, col) {
      return this.selectedPiece && 
             this.selectedPiece.row === row && 
             this.selectedPiece.col === col;
    },
    
    isLastMove(row, col) {
      if (this.moveHistory.length === 0) return false;
      const lastMove = this.moveHistory[this.moveHistory.length - 1];
      return (lastMove.to.row === row && lastMove.to.col === col) ||
             (lastMove.from.row === row && lastMove.from.col === col);
    },
    
    isHintCell(row, col) {
      if (!this.hintMove) return false;
      return (this.hintMove.from.row === row && this.hintMove.from.col === col) ||
             (this.hintMove.to.row === row && this.hintMove.to.col === col);
    },
    
    isValidMoveTarget(row, col) {
      if (!this.selectedPiece || this.currentPlayer !== 'red') return false;
      if (this.board[row][col]) return false;
      
      // If must capture, only show capture moves
      const captures = this.getCaptureMovesForPiece(this.board, this.selectedPiece);
      if (captures.length > 0) {
        return captures.some(m => m.to.row === row && m.to.col === col);
      }
      
      // Check regular moves
      return this.validMovesCache.some(m => 
        m.from.row === this.selectedPiece.row && 
        m.from.col === this.selectedPiece.col &&
        m.to.row === row && m.to.col === col
      );
    },
    
    isCaptureTarget(row, col) {
      if (!this.selectedPiece || this.currentPlayer !== 'red') return false;
      
      const captures = this.getCaptureMovesForPiece(this.board, this.selectedPiece);
      return captures.some(m => m.to.row === row && m.to.col === col);
    },
    
    canPieceCapture(row, col) {
      return this.getCaptureMovesForPiece(this.board, { row, col }).length > 0;
    },
    
    handleCellClick(row, col) {
      if (this.currentPlayer === this.aiPlayer || this.gameOver || this.isThinking) return;
      
      // Clear hint when player makes a move
      this.hintMove = null;
      
      const clickedPiece = this.board[row][col];
      
      // If in chain capture mode, only allow continuing the chain
      if (this.mustContinueCapture) {
        if (this.selectedPiece) {
          const captures = this.getCaptureMovesForPiece(this.board, this.selectedPiece);
          const captureMove = captures.find(m => m.to.row === row && m.to.col === col);
          
          if (captureMove) {
            this.executeMove(captureMove, true);
            return;
          }
        }
        return;
      }
      
      // Check for forced captures
      const allCaptures = this.getAllCaptureMovesForPlayer(this.board, 'red');
      
      if (this.selectedPiece) {
        // Clicking on the same piece deselects it
        if (this.selectedPiece.row === row && this.selectedPiece.col === col) {
          this.selectedPiece = null;
          return;
        }
        
        // Try to make a move
        const pieceCaptures = this.getCaptureMovesForPiece(this.board, this.selectedPiece);
        
        // If there are captures available, must capture
        if (allCaptures.length > 0) {
          const captureMove = pieceCaptures.find(m => m.to.row === row && m.to.col === col);
          if (captureMove) {
            this.executeMove(captureMove, true);
            return;
          }
          
          // If clicking another piece that can capture, select it
          if (clickedPiece && clickedPiece.color === 'red') {
            const newPieceCaptures = this.getCaptureMovesForPiece(this.board, { row, col });
            if (newPieceCaptures.length > 0) {
              this.selectedPiece = { row, col };
            }
          }
          return;
        }
        
        // Regular move
        const regularMoves = this.getRegularMovesForPiece(this.board, this.selectedPiece);
        const move = regularMoves.find(m => m.to.row === row && m.to.col === col);
        
        if (move) {
          this.executeMove(move, false);
        } else if (clickedPiece && clickedPiece.color === 'red') {
          this.selectedPiece = { row, col };
        }
      } else {
        // Select a piece
        if (clickedPiece && clickedPiece.color === 'red') {
          // If captures are available, only allow selecting pieces that can capture
          if (allCaptures.length > 0) {
            const pieceCanCapture = allCaptures.some(m => 
              m.from.row === row && m.from.col === col
            );
            if (pieceCanCapture) {
              this.selectedPiece = { row, col };
            }
          } else {
            this.selectedPiece = { row, col };
          }
        }
      }
    },
    
    executeMove(move, isCapture) {
      // Save state for undo
      this.boardHistory.push({
        board: JSON.parse(JSON.stringify(this.board)),
        capturedByPlayer: this.capturedByPlayer,
        capturedByAI: this.capturedByAI,
        currentPlayer: this.currentPlayer
      });
      
      const piece = this.board[move.from.row][move.from.col];
      
      // Move the piece
      this.board[move.to.row][move.to.col] = piece;
      this.board[move.from.row][move.from.col] = null;
      
      // Handle capture
      if (isCapture && move.captured) {
        this.board[move.captured.row][move.captured.col] = null;
        if (this.currentPlayer === 'red') {
          this.capturedByPlayer++;
        } else {
          this.capturedByAI++;
        }
      }
      
      // Check for king promotion
      const wasKing = piece.isKing;
      if (this.shouldPromoteToKing(piece, move.to.row)) {
        piece.isKing = true;
      }
      
      // Record move
      this.moveHistory.push({
        player: this.currentPlayer,
        from: move.from,
        to: move.to,
        captured: isCapture,
        promoted: !wasKing && piece.isKing
      });
      
      this.totalMoves++;
      
      // Check for chain capture
      if (isCapture && !wasKing) {
        const moreCaptures = this.getCaptureMovesForPiece(this.board, move.to);
        if (moreCaptures.length > 0) {
          this.mustContinueCapture = true;
          this.chainCapturePiece = move.to;
          this.selectedPiece = move.to;
          return;
        }
      }
      
      // Clear chain capture state
      this.mustContinueCapture = false;
      this.chainCapturePiece = null;
      this.selectedPiece = null;
      
      // Track position for draw detection
      this.trackPosition();
      
      // Check for game over
      if (this.checkGameOver()) return;
      
      // Switch player
      this.switchPlayer();
      
      // AI's turn
      if (this.currentPlayer === this.aiPlayer) {
        this.isThinking = true;
        setTimeout(() => this.aiMove(), 500);
      }
    },
    
    shouldPromoteToKing(piece, row) {
      return (piece.color === 'red' && row === 0) || 
             (piece.color === 'black' && row === 7);
    },
    
    getCaptureMovesForPiece(board, from) {
      const piece = board[from.row][from.col];
      if (!piece) return [];
      
      const captures = [];
      const directions = this.getMoveDirections(piece);
      
      for (const dir of directions) {
        if (piece.isKing) {
          // Kings can capture at distance (flying kings style)
          this.getKingCaptures(board, from, dir, captures, piece);
        } else {
          // Regular piece capture
          const jumpRow = from.row + dir.row * 2;
          const jumpCol = from.col + dir.col * 2;
          const midRow = from.row + dir.row;
          const midCol = from.col + dir.col;
          
          if (this.isValidPosition(jumpRow, jumpCol) && 
              !board[jumpRow][jumpCol] &&
              board[midRow][midCol] &&
              board[midRow][midCol].color !== piece.color) {
            captures.push({
              from,
              to: { row: jumpRow, col: jumpCol },
              captured: { row: midRow, col: midCol }
            });
          }
        }
      }
      
      return captures;
    },
    
    getKingCaptures(board, from, dir, captures, piece) {
      let distance = 1;
      let foundEnemy = null;
      let checkRow = from.row + dir.row * distance;
      let checkCol = from.col + dir.col * distance;
      
      while (this.isValidPosition(checkRow, checkCol)) {
        checkRow = from.row + dir.row * distance;
        checkCol = from.col + dir.col * distance;
        
        if (!this.isValidPosition(checkRow, checkCol)) break;
        
        const cellPiece = board[checkRow][checkCol];
        
        if (cellPiece) {
          if (foundEnemy) break; // Can't jump two pieces
          
          if (cellPiece.color === piece.color) break; // Own piece blocks
          
          foundEnemy = { row: checkRow, col: checkCol };
        } else if (foundEnemy) {
          // Found a landing spot after enemy
          captures.push({
            from,
            to: { row: checkRow, col: checkCol },
            captured: foundEnemy
          });
        }
        
        distance++;
      }
    },
    
    getRegularMovesForPiece(board, from) {
      const piece = board[from.row][from.col];
      if (!piece) return [];
      
      const moves = [];
      const directions = this.getMoveDirections(piece);
      
      for (const dir of directions) {
        if (piece.isKing) {
          // Kings can move multiple squares
          let distance = 1;
          let newRow = from.row + dir.row * distance;
          let newCol = from.col + dir.col * distance;
          while (this.isValidPosition(newRow, newCol) && !board[newRow][newCol]) {
            newRow = from.row + dir.row * distance;
            newCol = from.col + dir.col * distance;
            
            if (!this.isValidPosition(newRow, newCol)) break;
            if (board[newRow][newCol]) break;
            
            moves.push({
              from,
              to: { row: newRow, col: newCol }
            });
            
            distance++;
          }
        } else {
          // Regular piece moves one square
          const newRow = from.row + dir.row;
          const newCol = from.col + dir.col;
          
          if (this.isValidPosition(newRow, newCol) && !board[newRow][newCol]) {
            moves.push({
              from,
              to: { row: newRow, col: newCol }
            });
          }
        }
      }
      
      return moves;
    },
    
    getMoveDirections(piece) {
      if (piece.isKing) {
        return [
          { row: 1, col: 1 },
          { row: 1, col: -1 },
          { row: -1, col: 1 },
          { row: -1, col: -1 }
        ];
      }
      
      // Regular pieces - red moves up, black moves down
      if (piece.color === 'red') {
        return [
          { row: -1, col: 1 },
          { row: -1, col: -1 }
        ];
      } else {
        return [
          { row: 1, col: 1 },
          { row: 1, col: -1 }
        ];
      }
    },
    
    getAllCaptureMovesForPlayer(board, player) {
      const captures = [];
      
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const piece = board[row][col];
          if (piece && piece.color === player) {
            const pieceCaptures = this.getCaptureMovesForPiece(board, { row, col });
            captures.push(...pieceCaptures);
          }
        }
      }
      
      return captures;
    },
    
    getAllMovesForPlayer(board, player) {
      const captures = this.getAllCaptureMovesForPlayer(board, player);
      
      // If captures available, must capture (mandatory capture rule)
      if (captures.length > 0) {
        return captures;
      }
      
      const moves = [];
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const piece = board[row][col];
          if (piece && piece.color === player) {
            const pieceMoves = this.getRegularMovesForPiece(board, { row, col });
            moves.push(...pieceMoves);
          }
        }
      }
      
      return moves;
    },
    
    isValidPosition(row, col) {
      return row >= 0 && row < 8 && col >= 0 && col < 8;
    },
    
    updateValidMovesCache() {
      this.validMovesCache = this.getAllMovesForPlayer(this.board, 'red');
      this.captureMovesCache = this.getAllCaptureMovesForPlayer(this.board, 'red');
    },
    
    switchPlayer() {
      this.currentPlayer = this.currentPlayer === 'red' ? 'black' : 'red';
      if (this.currentPlayer === 'red') {
        this.updateValidMovesCache();
      }
    },
    
    // ===========================================
    // AI METHODS - Enhanced Minimax with Alpha-Beta
    // ===========================================
    
    aiMove() {
      const difficultySettings = this.difficultyLevels.find(d => d.name === this.difficulty);
      const depth = difficultySettings.depth;
      const randomness = difficultySettings.randomness;
      
      // Clear transposition table periodically
      if (this.transpositionTable.size > 100000) {
        this.transpositionTable.clear();
      }
      
      let bestMove = null;
      
      // Try opening book first
      if (this.totalMoves < 8) {
        bestMove = this.getOpeningMove();
      }
      
      // Use iterative deepening for better move ordering
      if (!bestMove) {
        bestMove = this.iterativeDeepening(depth, randomness);
      }
      
      if (bestMove) {
        this.executeAIMove(bestMove);
      } else {
        this.gameOver = true;
        this.winner = 'red';
        this.gameOverReason = 'AI has no valid moves!';
      }
      
      this.isThinking = false;
    },
    
    iterativeDeepening(maxDepth, randomness) {
      let bestMove = null;
      let bestMoves = [];
      
      for (let depth = 2; depth <= maxDepth; depth += 2) {
        const result = this.minimaxRoot(this.board, depth, randomness);
        if (result.move) {
          bestMove = result.move;
          bestMoves = result.topMoves || [result.move];
        }
      }
      
      // Add some randomness for easier difficulties
      if (randomness > 0 && bestMoves.length > 1 && Math.random() < randomness) {
        return bestMoves[Math.floor(Math.random() * Math.min(3, bestMoves.length))];
      }
      
      return bestMove;
    },
    
    minimaxRoot(board, depth) {
      const moves = this.getAllMovesForPlayer(board, 'black');
      if (moves.length === 0) return { move: null, score: -Infinity };
      
      // Prioritize captures
      const sortedMoves = this.sortMoves(moves, board, 'black');
      
      let bestScore = -Infinity;
      let bestMove = null;
      const topMoves = [];
      let alpha = -Infinity;
      const beta = Infinity;
      
      for (const move of sortedMoves) {
        const newBoard = this.simulateMove(board, move);
        
        // Check for chain captures
        let score;
        if (move.captured) {
          const chainMoves = this.getCaptureMovesForPiece(newBoard, move.to);
          if (chainMoves.length > 0) {
            score = this.evaluateChainCapture(newBoard, move.to, depth - 1, alpha, beta, true);
          } else {
            score = this.minimax(newBoard, depth - 1, false, alpha, beta);
          }
        } else {
          score = this.minimax(newBoard, depth - 1, false, alpha, beta);
        }
        
        if (score > bestScore) {
          bestScore = score;
          bestMove = move;
          topMoves.unshift(move);
          if (topMoves.length > 5) topMoves.pop();
        } else if (score > bestScore - 50) {
          topMoves.push(move);
        }
        
        alpha = Math.max(alpha, score);
      }
      
      return { move: bestMove, score: bestScore, topMoves };
    },
    
    minimax(board, depth, isMaximizing, alpha, beta) {
      // Check transposition table
      const boardKey = this.getBoardKey(board);
      const cached = this.transpositionTable.get(boardKey + depth + isMaximizing);
      if (cached !== undefined) return cached;
      
      // Terminal conditions
      if (depth === 0) {
        const score = this.evaluateBoard(board);
        this.transpositionTable.set(boardKey + depth + isMaximizing, score);
        return score;
      }
      
      const player = isMaximizing ? 'black' : 'red';
      const moves = this.getAllMovesForPlayer(board, player);
      
      if (moves.length === 0) {
        const score = isMaximizing ? -10000 + depth : 10000 - depth;
        return score;
      }
      
      const sortedMoves = this.sortMoves(moves, board, player);
      
      if (isMaximizing) {
        let maxScore = -Infinity;
        
        for (const move of sortedMoves) {
          const newBoard = this.simulateMove(board, move);
          let score;
          
          if (move.captured) {
            const chainMoves = this.getCaptureMovesForPiece(newBoard, move.to);
            if (chainMoves.length > 0) {
              score = this.evaluateChainCapture(newBoard, move.to, depth - 1, alpha, beta, true);
            } else {
              score = this.minimax(newBoard, depth - 1, false, alpha, beta);
            }
          } else {
            score = this.minimax(newBoard, depth - 1, false, alpha, beta);
          }
          
          maxScore = Math.max(maxScore, score);
          alpha = Math.max(alpha, score);
          
          if (beta <= alpha) break;
        }
        
        this.transpositionTable.set(boardKey + depth + isMaximizing, maxScore);
        return maxScore;
      } else {
        let minScore = Infinity;
        
        for (const move of sortedMoves) {
          const newBoard = this.simulateMove(board, move);
          let score;
          
          if (move.captured) {
            const chainMoves = this.getCaptureMovesForPiece(newBoard, move.to);
            if (chainMoves.length > 0) {
              score = this.evaluateChainCapture(newBoard, move.to, depth - 1, alpha, beta, false);
            } else {
              score = this.minimax(newBoard, depth - 1, true, alpha, beta);
            }
          } else {
            score = this.minimax(newBoard, depth - 1, true, alpha, beta);
          }
          
          minScore = Math.min(minScore, score);
          beta = Math.min(beta, score);
          
          if (beta <= alpha) break;
        }
        
        this.transpositionTable.set(boardKey + depth + isMaximizing, minScore);
        return minScore;
      }
    },
    
    evaluateChainCapture(board, pos, depth, alpha, beta, isMaximizing) {
      const chainMoves = this.getCaptureMovesForPiece(board, pos);
      
      if (chainMoves.length === 0) {
        return this.minimax(board, depth, !isMaximizing, alpha, beta);
      }
      
      let bestScore = isMaximizing ? -Infinity : Infinity;
      
      for (const move of chainMoves) {
        const newBoard = this.simulateMove(board, move);
        const moreCaptures = this.getCaptureMovesForPiece(newBoard, move.to);
        
        let score;
        if (moreCaptures.length > 0) {
          score = this.evaluateChainCapture(newBoard, move.to, depth, alpha, beta, isMaximizing);
        } else {
          score = this.minimax(newBoard, depth, !isMaximizing, alpha, beta);
        }
        
        if (isMaximizing) {
          bestScore = Math.max(bestScore, score);
          alpha = Math.max(alpha, score);
        } else {
          bestScore = Math.min(bestScore, score);
          beta = Math.min(beta, score);
        }
        
        if (beta <= alpha) break;
      }
      
      return bestScore;
    },
    
    sortMoves(moves, board, player) {
      // Prioritize captures, then king moves, then central moves
      return moves.sort((a, b) => {
        let scoreA = 0;
        let scoreB = 0;
        
        // Captures are highest priority
        if (a.captured) scoreA += 1000;
        if (b.captured) scoreB += 1000;
        
        // King captures even higher
        const pieceA = board[a.from.row][a.from.col];
        const pieceB = board[b.from.row][b.from.col];
        if (a.captured && pieceA?.isKing) scoreA += 500;
        if (b.captured && pieceB?.isKing) scoreB += 500;
        
        // Promotion moves
        if (player === 'black' && a.to.row === 7 && !pieceA?.isKing) scoreA += 300;
        if (player === 'black' && b.to.row === 7 && !pieceB?.isKing) scoreB += 300;
        if (player === 'red' && a.to.row === 0 && !pieceA?.isKing) scoreA += 300;
        if (player === 'red' && b.to.row === 0 && !pieceB?.isKing) scoreB += 300;
        
        // Center control
        const centerDistA = Math.abs(a.to.col - 3.5) + Math.abs(a.to.row - 3.5);
        const centerDistB = Math.abs(b.to.col - 3.5) + Math.abs(b.to.row - 3.5);
        scoreA -= centerDistA * 10;
        scoreB -= centerDistB * 10;
        
        return scoreB - scoreA;
      });
    },
    
    simulateMove(board, move) {
      const newBoard = JSON.parse(JSON.stringify(board));
      const piece = newBoard[move.from.row][move.from.col];
      
      newBoard[move.to.row][move.to.col] = piece;
      newBoard[move.from.row][move.from.col] = null;
      
      if (move.captured) {
        newBoard[move.captured.row][move.captured.col] = null;
      }
      
      // King promotion
      if (piece.color === 'red' && move.to.row === 0) piece.isKing = true;
      if (piece.color === 'black' && move.to.row === 7) piece.isKing = true;
      
      return newBoard;
    },
    
    getBoardKey(board) {
      return board.map(row => 
        row.map(cell => 
          cell ? (cell.color[0] + (cell.isKing ? 'K' : '')) : '.'
        ).join('')
      ).join('|');
    },
    
    // ===========================================
    // EVALUATION FUNCTION - Enhanced
    // ===========================================
    
    evaluateBoard(board) {
      let score = 0;
      
      // Piece square tables for positional evaluation
      const manPST = [
        [0,  0,  0,  0,  0,  0,  0,  0],
        [0, 10, 10, 10, 10, 10, 10,  0],
        [0, 10, 20, 20, 20, 20, 10,  0],
        [0, 10, 20, 30, 30, 20, 10,  0],
        [0, 10, 20, 30, 30, 20, 10,  0],
        [0, 10, 20, 20, 20, 20, 10,  0],
        [0, 10, 10, 10, 10, 10, 10,  0],
        [0,  0,  0,  0,  0,  0,  0,  0]
      ];
      
      const kingPST = [
        [50, 40, 40, 40, 40, 40, 40, 50],
        [40, 30, 20, 20, 20, 20, 30, 40],
        [40, 20, 10, 10, 10, 10, 20, 40],
        [40, 20, 10,  0,  0, 10, 20, 40],
        [40, 20, 10,  0,  0, 10, 20, 40],
        [40, 20, 10, 10, 10, 10, 20, 40],
        [40, 30, 20, 20, 20, 20, 30, 40],
        [50, 40, 40, 40, 40, 40, 40, 50]
      ];
      
      let blackPieces = 0, redPieces = 0;
      let blackKings = 0, redKings = 0;
      let blackMobility = 0, redMobility = 0;
      
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const piece = board[row][col];
          if (!piece) continue;
          
          const isBlack = piece.color === 'black';
          let pieceScore = 0;
          
          // Base piece value
          if (piece.isKing) {
            pieceScore = 300; // Kings are very valuable
            if (isBlack) blackKings++;
            else redKings++;
            
            // King position - prefer center in endgame
            pieceScore += kingPST[row][col];
          } else {
            pieceScore = 100; // Regular piece base value
            if (isBlack) blackPieces++;
            else redPieces++;
            
            // Advancement bonus
            if (isBlack) {
              pieceScore += row * 10; // Black wants to advance (increase row)
              pieceScore += manPST[row][col];
            } else {
              pieceScore += (7 - row) * 10; // Red wants to advance (decrease row)
              pieceScore += manPST[7 - row][col];
            }
          }
          
          // Edge control (back row defense)
          if ((isBlack && row === 0) || (!isBlack && row === 7)) {
            pieceScore += 20; // Back row pieces are defensive
          }
          
          // Protected pieces bonus
          if (this.isPieceProtected(board, row, col)) {
            pieceScore += 15;
          }
          
          // Mobility - calculate possible moves
          const moves = this.getRegularMovesForPiece(board, { row, col });
          const captures = this.getCaptureMovesForPiece(board, { row, col });
          const mobility = moves.length + captures.length * 2;
          
          if (isBlack) {
            blackMobility += mobility;
            score += pieceScore;
          } else {
            redMobility += mobility;
            score -= pieceScore;
          }
        }
      }
      
      // Mobility bonus
      score += (blackMobility - redMobility) * 5;
      
      // Piece advantage scaling
      const totalPieces = blackPieces + redPieces + blackKings + redKings;
      const pieceDiff = (blackPieces + blackKings) - (redPieces + redKings);
      
      // In endgame, piece advantage matters more
      if (totalPieces <= 8) {
        score += pieceDiff * 50;
        
        // Kings vs men endgame bonus
        if (blackKings > 0 && redKings === 0 && redPieces > 0) {
          score += 100;
        }
        if (redKings > 0 && blackKings === 0 && blackPieces > 0) {
          score -= 100;
        }
      }
      
      // Trade bonus when ahead
      if (pieceDiff > 0) {
        score += (12 - totalPieces) * 10; // Encourage trades when ahead
      } else if (pieceDiff < 0) {
        score -= (12 - totalPieces) * 10; // Discourage trades when behind
      }
      
      return score;
    },
    
    isPieceProtected(board, row, col) {
      const piece = board[row][col];
      if (!piece) return false;
      
      const directions = [
        { row: -1, col: -1 }, { row: -1, col: 1 },
        { row: 1, col: -1 }, { row: 1, col: 1 }
      ];
      
      for (const dir of directions) {
        const checkRow = row + dir.row;
        const checkCol = col + dir.col;
        
        if (this.isValidPosition(checkRow, checkCol)) {
          const neighbor = board[checkRow][checkCol];
          if (neighbor && neighbor.color === piece.color) {
            return true;
          }
        }
      }
      
      return false;
    },
    
    getOpeningMove() {
      // Simple opening book responses
      const moves = this.getAllMovesForPlayer(this.board, 'black');
      
      // Prefer central development in opening
      const centralMoves = moves.filter(m => 
        m.to.col >= 2 && m.to.col <= 5 && m.to.row >= 2 && m.to.row <= 5
      );
      
      if (centralMoves.length > 0) {
        return centralMoves[Math.floor(Math.random() * centralMoves.length)];
      }
      
      return null;
    },
    
    executeAIMove(move) {
      const isCapture = !!move.captured;
      
      // Save state
      this.boardHistory.push({
        board: JSON.parse(JSON.stringify(this.board)),
        capturedByPlayer: this.capturedByPlayer,
        capturedByAI: this.capturedByAI,
        currentPlayer: this.currentPlayer
      });
      
      const piece = this.board[move.from.row][move.from.col];
      
      // Execute move
      this.board[move.to.row][move.to.col] = piece;
      this.board[move.from.row][move.from.col] = null;
      
      if (isCapture) {
        this.board[move.captured.row][move.captured.col] = null;
        this.capturedByAI++;
      }
      
      // King promotion
      const wasKing = piece.isKing;
      if (piece.color === 'black' && move.to.row === 7) {
        piece.isKing = true;
      }
      
      // Record move
      this.moveHistory.push({
        player: 'black',
        from: move.from,
        to: move.to,
        captured: isCapture,
        promoted: !wasKing && piece.isKing
      });
      
      this.totalMoves++;
      
      // Check for chain capture
      if (isCapture && !wasKing) {
        const moreCaptures = this.getCaptureMovesForPiece(this.board, move.to);
        if (moreCaptures.length > 0) {
          // AI continues chain capture
          setTimeout(() => {
            const bestChainMove = this.selectBestChainCapture(moreCaptures);
            this.executeAIMove(bestChainMove);
          }, 400);
          return;
        }
      }
      
      // Track position
      this.trackPosition();
      
      // Check game over
      if (this.checkGameOver()) return;
      
      // Switch to player
      this.switchPlayer();
    },
    
    selectBestChainCapture(captures) {
      // AI selects the best chain capture
      let bestCapture = captures[0];
      let bestScore = -Infinity;
      
      for (const capture of captures) {
        const newBoard = this.simulateMove(this.board, capture);
        let score = this.evaluateBoard(newBoard);
        
        // Also consider further chain potential
        const moreCaptures = this.getCaptureMovesForPiece(newBoard, capture.to);
        if (moreCaptures.length > 0) {
          score += 50 * moreCaptures.length;
        }
        
        if (score > bestScore) {
          bestScore = score;
          bestCapture = capture;
        }
      }
      
      return bestCapture;
    },
    
    // ===========================================
    // GAME STATE METHODS
    // ===========================================
    
    trackPosition() {
      const key = this.getBoardKey(this.board);
      const count = (this.positionHistory.get(key) || 0) + 1;
      this.positionHistory.set(key, count);
    },
    
    checkGameOver() {
      // Check for no pieces
      const blackCount = this.countPieces('black');
      const redCount = this.countPieces('red');
      
      if (blackCount === 0) {
        this.gameOver = true;
        this.winner = 'red';
        this.gameOverReason = 'You captured all AI pieces!';
        return true;
      }
      
      if (redCount === 0) {
        this.gameOver = true;
        this.winner = 'black';
        this.gameOverReason = 'AI captured all your pieces!';
        return true;
      }
      
      // Check for no moves
      const nextPlayer = this.currentPlayer === 'red' ? 'black' : 'red';
      const moves = this.getAllMovesForPlayer(this.board, nextPlayer);
      
      if (moves.length === 0) {
        this.gameOver = true;
        this.winner = nextPlayer === 'red' ? 'black' : 'red';
        this.gameOverReason = `${nextPlayer === 'red' ? 'You have' : 'AI has'} no valid moves!`;
        return true;
      }
      
      // Check for threefold repetition
      const key = this.getBoardKey(this.board);
      if ((this.positionHistory.get(key) || 0) >= 3) {
        this.gameOver = true;
        this.winner = 'draw';
        this.gameOverReason = 'Draw by threefold repetition!';
        return true;
      }
      
      // Check for 100 move rule (50 moves each without capture)
      if (this.totalMoves >= 100) {
        const recentCaptures = this.moveHistory.slice(-100).filter(m => m.captured);
        if (recentCaptures.length === 0) {
          this.gameOver = true;
          this.winner = 'draw';
          this.gameOverReason = 'Draw by 50-move rule!';
          return true;
        }
      }
      
      return false;
    },
    
    countPieces(color) {
      let count = 0;
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          if (this.board[row][col]?.color === color) count++;
        }
      }
      return count;
    },
    
    countKings(color) {
      let count = 0;
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const piece = this.board[row][col];
          if (piece?.color === color && piece.isKing) count++;
        }
      }
      return count;
    },
    
    // ===========================================
    // PLAYER HELPER METHODS
    // ===========================================
    
    undoMove() {
      if (!this.canUndo || this.boardHistory.length < 2) return;
      
      // Undo both player and AI move
      this.boardHistory.pop(); // Remove AI move
      const playerState = this.boardHistory.pop(); // Get player's previous state
      
      if (playerState) {
        this.board = playerState.board;
        this.capturedByPlayer = playerState.capturedByPlayer;
        this.capturedByAI = playerState.capturedByAI;
        this.currentPlayer = 'red';
        
        // Remove last two moves from history
        this.moveHistory = this.moveHistory.slice(0, -2);
        this.totalMoves = Math.max(0, this.totalMoves - 2);
        
        this.selectedPiece = null;
        this.mustContinueCapture = false;
        this.chainCapturePiece = null;
        this.hintMove = null;
        
        this.updateValidMovesCache();
      }
    },
    
    showHint() {
      if (this.currentPlayer !== 'red' || this.hintsRemaining <= 0) return;
      
      this.hintsRemaining--;
      
      // Use AI to find a good move for the player
      const moves = this.getAllMovesForPlayer(this.board, 'red');
      if (moves.length === 0) return;
      
      // Evaluate moves to find the best one
      let bestMove = moves[0];
      let bestScore = Infinity; // Lower is better for red (player)
      
      for (const move of moves) {
        const newBoard = this.simulateMove(this.board, move);
        const score = this.evaluateBoard(newBoard);
        
        if (score < bestScore) {
          bestScore = score;
          bestMove = move;
        }
      }
      
      this.hintMove = bestMove;
      
      // Clear hint after 3 seconds
      setTimeout(() => {
        this.hintMove = null;
      }, 3000);
    },
    
    formatMove(move) {
      const cols = 'ABCDEFGH';
      return `${cols[move.from.col]}${8 - move.from.row} → ${cols[move.to.col]}${8 - move.to.row}`;
    },
    
    resetGame() {
      this.board = this.initializeBoard();
      this.currentPlayer = 'red';
      this.selectedPiece = null;
      this.gameStarted = false;
      this.gameOver = false;
      this.winner = null;
      this.gameOverReason = '';
      this.isThinking = false;
      this.capturedByPlayer = 0;
      this.capturedByAI = 0;
      this.totalMoves = 0;
      this.moveHistory = [];
      this.boardHistory = [];
      this.hintsRemaining = 3;
      this.hintMove = null;
      this.mustContinueCapture = false;
      this.chainCapturePiece = null;
      this.validMovesCache = [];
      this.captureMovesCache = [];
      this.transpositionTable.clear();
      this.positionHistory.clear();
    },
    
    goBack() {
      this.$router.go(-1);
    }
  },
  
  mounted() {
    setTimeout(() => {
      document.querySelectorAll('.animated').forEach(el => el.classList.add('fade-in'));
    }, 100);
  }
};
</script>

<style scoped>
.checkers-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  position: relative;
}

/* Game Header */
.game-header {
  margin-bottom: 20px;
  opacity: 0;
  transform: translateY(-20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.game-header.fade-in {
  opacity: 1;
  transform: translateY(0);
}

.score-panel {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 15px 30px;
}

.player-score {
  text-align: center;
}

.score-label {
  display: block;
  font-size: 0.9em;
  color: rgba(255,255,255,0.7);
  margin-bottom: 5px;
}

.score-value {
  font-size: 2em;
  font-weight: bold;
}

.red-score .score-value {
  color: #ff6b6b;
}

.black-score .score-value {
  color: #a0a0a0;
}

.vs-divider {
  font-size: 1.5em;
  color: rgba(255,255,255,0.5);
  font-weight: bold;
}

/* Difficulty Selector */
.difficulty-selector {
  text-align: center;
  padding: 30px;
  background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
  backdrop-filter: blur(10px);
  border-radius: 15px;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.difficulty-selector.fade-in {
  opacity: 1;
  transform: translateY(0);
}

.difficulty-selector h3 {
  color: rgba(255,255,255,0.9);
  margin-bottom: 20px;
  font-size: 1.3em;
}

.difficulty-buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 25px;
}

.diff-btn {
  padding: 12px 24px;
  background: rgba(255,255,255,0.1);
  border-radius: 10px;
  color: rgba(255,255,255,0.8);
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1em;
}

.diff-btn:hover {
  background: rgba(255,255,255,0.2);
  transform: translateY(-2px);
}

.diff-btn.active {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.start-btn {
  padding: 15px 50px;
  background: linear-gradient(135deg, #11998e, #38ef7d);
  border-radius: 30px;
  color: white;
  font-size: 1.2em;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(17, 153, 142, 0.4);
}

.start-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(17, 153, 142, 0.5);
}

/* Checkers Board */
.checkers-board {
  display: flex;
  flex-direction: column;
  width: min(400px, 90vw);
  height: min(400px, 90vw);
  border: 8px solid #2c1810;
  border-radius: 8px;
  margin: 20px auto;
  box-shadow: 
    0 0 0 4px #8b4513,
    0 10px 40px rgba(0,0,0,0.4),
    inset 0 0 20px rgba(0,0,0,0.2);
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.checkers-board.fade-in {
  opacity: 1;
  transform: translateY(0);
}

.row {
  display: flex;
  flex: 1;
}

.cell {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all 0.2s ease;
}

.cell.light {
  background: linear-gradient(135deg, #f0d9b5, #e8c89e);
}

.cell.dark {
  background: linear-gradient(135deg, #b58863, #8b5a2b);
}

.cell.selected {
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.6), rgba(255, 193, 7, 0.6)) !important;
  box-shadow: inset 0 0 15px rgba(255, 215, 0, 0.5);
}

.cell.last-move {
  box-shadow: inset 0 0 10px rgba(76, 175, 80, 0.5);
}

.cell.hint-cell {
  animation: hint-pulse 1s ease-in-out infinite;
}

.cell.chain-piece {
  animation: chain-pulse 0.5s ease-in-out infinite;
}

@keyframes hint-pulse {
  0%, 100% { box-shadow: inset 0 0 15px rgba(33, 150, 243, 0.6); }
  50% { box-shadow: inset 0 0 25px rgba(33, 150, 243, 0.9); }
}

@keyframes chain-pulse {
  0%, 100% { box-shadow: inset 0 0 15px rgba(255, 152, 0, 0.6); }
  50% { box-shadow: inset 0 0 25px rgba(255, 152, 0, 0.9); }
}

/* Move and Capture Indicators */
.move-indicator {
  position: absolute;
  width: 30%;
  height: 30%;
  background: rgba(76, 175, 80, 0.6);
  border-radius: 50%;
  animation: pulse 1.5s ease-in-out infinite;
}

.capture-indicator {
  position: absolute;
  width: 80%;
  height: 80%;
  border: 4px solid rgba(244, 67, 54, 0.7);
  border-radius: 50%;
  animation: capture-pulse 1s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.2); opacity: 0.9; }
}

@keyframes capture-pulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.9; }
}

/* Pieces */
.piece {
  width: 80%;
  height: 80%;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.piece:hover {
  transform: scale(1.08);
}

.piece.red {
  background: linear-gradient(145deg, #ff6b6b, #c0392b);
  box-shadow: 
    0 4px 8px rgba(0,0,0,0.3),
    inset 0 2px 4px rgba(255,255,255,0.3),
    inset 0 -2px 4px rgba(0,0,0,0.2);
  border: 2px solid #e74c3c;
}

.piece.black {
  background: linear-gradient(145deg, #4a4a4a, #1a1a1a);
  box-shadow: 
    0 4px 8px rgba(0,0,0,0.4),
    inset 0 2px 4px rgba(255,255,255,0.1),
    inset 0 -2px 4px rgba(0,0,0,0.3);
  border: 2px solid #333;
}

.piece.king {
  box-shadow: 
    0 0 15px rgba(255, 215, 0, 0.6),
    0 4px 8px rgba(0,0,0,0.3),
    inset 0 2px 4px rgba(255,255,255,0.3);
}

.piece.selected-piece {
  transform: scale(1.1);
  box-shadow: 
    0 0 20px rgba(255, 215, 0, 0.8),
    0 6px 12px rgba(0,0,0,0.4);
}

.piece.can-capture {
  animation: can-capture-glow 1s ease-in-out infinite;
}

@keyframes can-capture-glow {
  0%, 100% { box-shadow: 0 0 10px rgba(255, 152, 0, 0.5), 0 4px 8px rgba(0,0,0,0.3); }
  50% { box-shadow: 0 0 20px rgba(255, 152, 0, 0.8), 0 4px 8px rgba(0,0,0,0.3); }
}

.king-crown {
  color: gold;
  font-size: 1.4em;
  text-shadow: 0 2px 4px rgba(0,0,0,0.5);
  position: absolute;
}

/* Game Status */
.game-status {
  text-align: center;
  margin: 15px 0;
}

.status {
  font-size: 1.3em;
  font-weight: bold;
  padding: 10px 20px;
  border-radius: 10px;
  display: inline-block;
}

.status.red {
  color: #ff6b6b;
  background: rgba(255, 107, 107, 0.1);
}

.status.black {
  color: #a0a0a0;
  background: rgba(160, 160, 160, 0.1);
}

.thinking-dots {
  animation: dots 1.5s steps(4, end) infinite;
}

@keyframes dots {
  0%, 20% { content: '.'; }
  40% { content: '..'; }
  60% { content: '...'; }
  80%, 100% { content: ''; }
}

.winner-text {
  font-size: 1.2em;
}

/* Alerts */
.chain-capture-alert,
.force-capture-alert {
  margin-top: 10px;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
  animation: alert-pulse 1s ease-in-out infinite;
}

.chain-capture-alert {
  background: linear-gradient(135deg, rgba(255, 152, 0, 0.2), rgba(255, 193, 7, 0.2));
  color: #ff9800;
  border: 1px solid rgba(255, 152, 0, 0.4);
}

.force-capture-alert {
  background: linear-gradient(135deg, rgba(244, 67, 54, 0.2), rgba(233, 30, 99, 0.2));
  color: #f44336;
  border: 1px solid rgba(244, 67, 54, 0.4);
}

@keyframes alert-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

/* Move History */
.move-history {
  margin: 15px auto;
  max-width: 300px;
  background: rgba(255,255,255,0.05);
  border-radius: 10px;
  padding: 15px;
}

.move-history h4 {
  color: rgba(255,255,255,0.8);
  margin-bottom: 10px;
  font-size: 0.9em;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.history-item {
  font-size: 0.85em;
  color: rgba(255,255,255,0.7);
  padding: 5px 10px;
  background: rgba(255,255,255,0.05);
  border-radius: 5px;
}

.capture-badge {
  color: #f44336;
  font-weight: bold;
  margin-left: 5px;
}

/* Controls */
.controls {
  text-align: center;
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.controls.fade-in {
  opacity: 1;
  transform: translateY(0);
}

.button {
  padding: 12px 20px;
  background: linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05));
  backdrop-filter: blur(10px);
  border-radius: 10px;
  color: rgb(146, 169, 203);
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.95em;
  border: 1px solid rgba(255,255,255,0.1);
}

.button:hover:not(.disabled) {
  background: linear-gradient(135deg, rgba(255,255,255,0.25), rgba(255,255,255,0.1));
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

.button.disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.button.hint-btn {
  background: linear-gradient(135deg, rgba(33, 150, 243, 0.3), rgba(33, 150, 243, 0.1));
}

/* Game Stats */
.game-stats {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top: 20px;
  padding: 15px;
  background: rgba(255,255,255,0.05);
  border-radius: 10px;
}

.stat-item {
  text-align: center;
}

.stat-label {
  display: block;
  font-size: 0.8em;
  color: rgba(255,255,255,0.6);
  margin-bottom: 5px;
}

.stat-value {
  font-size: 1.3em;
  font-weight: bold;
  color: rgba(255,255,255,0.9);
}

/* Thinking Overlay */
.thinking-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  z-index: 100;
  backdrop-filter: blur(2px);
}

.thinking-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(255,255,255,0.2);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.thinking-overlay span {
  color: white;
  font-size: 1.1em;
}

/* Game Over Modal */
.game-over-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  backdrop-filter: blur(5px);
}

.modal-content {
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0,0,0,0.5);
  animation: modal-appear 0.3s ease-out;
}

@keyframes modal-appear {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-content h2 {
  font-size: 2em;
  margin-bottom: 15px;
  color: white;
}

.modal-content p {
  color: rgba(255,255,255,0.8);
  margin-bottom: 10px;
}

.modal-stats {
  margin: 20px 0;
  padding: 15px;
  background: rgba(255,255,255,0.1);
  border-radius: 10px;
}

.modal-stats p {
  margin: 5px 0;
  color: rgba(255,255,255,0.7);
}

.modal-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 25px;
}

.modal-buttons .button {
  padding: 15px 30px;
  font-size: 1.1em;
}

/* Animations */
.animated {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.animated.fade-in {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive */
@media (max-width: 480px) {
  .checkers-container {
    padding: 10px;
  }
  
  .score-panel {
    gap: 15px;
    padding: 10px 15px;
  }
  
  .score-value {
    font-size: 1.5em;
  }
  
  .difficulty-buttons {
    gap: 8px;
  }
  
  .diff-btn {
    padding: 10px 16px;
    font-size: 0.9em;
  }
  
  .controls {
    gap: 8px;
  }
  
  .button {
    padding: 10px 15px;
    font-size: 0.85em;
  }
  
  .game-stats {
    gap: 15px;
    padding: 10px;
  }
  
  .king-crown {
    font-size: 1.1em;
  }
}
</style>
