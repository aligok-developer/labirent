      function generateMaze(size) {
        var grid = [];
        for (var y = 0; y < size; y += 1) grid.push(Array(size).fill(1));
        var stack = [{ x: 1, y: 1 }];
        grid[1][1] = 0;
        while (stack.length) {
          var current = stack[stack.length - 1];
          var candidates = [
            { x: current.x, y: current.y - 2 },
            { x: current.x + 2, y: current.y },
            { x: current.x, y: current.y + 2 },
            { x: current.x - 2, y: current.y }
          ].filter(function (next) {
            return next.x > 0 && next.x < size - 1 && next.y > 0 && next.y < size - 1 && grid[next.y][next.x] === 1;
          });
          if (!candidates.length) {
            stack.pop();
            continue;
          }
          var next = shuffleQuiz(candidates)[0];
          grid[current.y + (next.y - current.y) / 2][current.x + (next.x - current.x) / 2] = 0;
          grid[next.y][next.x] = 0;
          stack.push(next);
        }
        return grid;
      }
      function getMazeDistance(grid, start, goal) {
        var queue = [{ x: start.x, y: start.y, distance: 0 }];
        var visited = {};
        var index = 0;
        visited[start.x + "," + start.y] = true;
        var directions = [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }];
        while (index < queue.length) {
          var current = queue[index];
          index += 1;
          if (current.x === goal.x && current.y === goal.y) return current.distance;
          directions.forEach(function (direction) {
            var x = current.x + direction.x;
            var y = current.y + direction.y;
            var key = x + "," + y;
            if (grid[y] && grid[y][x] === 0 && !visited[key]) {
              visited[key] = true;
              queue.push({ x: x, y: y, distance: current.distance + 1 });
            }
          });
        }
        return 0;
      }
      function getMazeGoalKey(goal, size, level) {
        return level + "|" + size + ":" + goal.x + "," + goal.y;
      }
      function chooseMazeGoal(grid, start, minDistance, maxDistance, recentGoals, level, requireFresh) {
        var size = grid.length;
        var directions = [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }];
        var candidates = [];
        var openCells = [];
        for (var y = 1; y < size - 1; y += 1) {
          for (var x = 1; x < size - 1; x += 1) {
            if (grid[y][x] !== 0 || (x === start.x && y === start.y)) continue;
            var cell = { x: x, y: y, distance: 0 };
            openCells.push(cell);
            var exits = directions.reduce(function (count, direction) {
              return count + (grid[y + direction.y] && grid[y + direction.y][x + direction.x] === 0 ? 1 : 0);
            }, 0);
            if (exits === 1) candidates.push(cell);
          }
        }
        (openCells.length ? openCells : candidates).forEach(function (cell) { cell.distance = getMazeDistance(grid, start, cell); });
        var lower = Math.max(1, Number(minDistance) || 1);
        var upper = Math.max(lower, Number(maxDistance) || size * size);
        var eligible = candidates.filter(function (cell) { return cell.distance >= lower && cell.distance <= upper; });
        if (!eligible.length) eligible = openCells.filter(function (cell) { return cell.distance >= lower && cell.distance <= upper; });
        if (!eligible.length) {
          var reachable = openCells.length ? openCells : candidates;
          var closestDistance = reachable.reduce(function (closest, cell) {
            return Math.abs(cell.distance - lower) < Math.abs(closest - lower) ? cell.distance : closest;
          }, reachable.length ? reachable[0].distance : 1);
          eligible = reachable.filter(function (cell) { return cell.distance === closestDistance; });
        }
        var history = Array.isArray(recentGoals) ? recentGoals : [];
        var freshCandidates = eligible.filter(function (cell) { return history.indexOf(getMazeGoalKey(cell, size, level)) < 0; });
        if (freshCandidates.length) {
          eligible = freshCandidates;
        } else if (requireFresh && history.length) {
          return null;
        } else if (history.length) {
          var oldestVisit = eligible.reduce(function (oldest, cell) {
            return Math.min(oldest, history.indexOf(getMazeGoalKey(cell, size, level)));
          }, history.length);
          eligible = eligible.filter(function (cell) { return history.indexOf(getMazeGoalKey(cell, size, level)) === oldestVisit; });
        }
        return eligible[Math.floor(Math.random() * eligible.length)] || { x: size - 2, y: size - 2, distance: 1 };
      }
      function revealMazeCells() {
        if (!mazeGame) return;
        var radius = mazeGame.vision;
        for (var y = Math.max(0, mazeGame.player.y - radius); y <= Math.min(mazeGame.size - 1, mazeGame.player.y + radius); y += 1) {
          for (var x = Math.max(0, mazeGame.player.x - radius); x <= Math.min(mazeGame.size - 1, mazeGame.player.x + radius); x += 1) {
            mazeGame.explored[y][x] = true;
          }
        }
      }
      function setAvatarFacing(avatar, dx, dy, mirrorContainer) {
        if (!avatar) return;
        var horizontal = Math.abs(Number(dx) || 0);
        var vertical = Math.abs(Number(dy) || 0);
        if (horizontal < 1 && vertical < 1) return;
        var direction = vertical > horizontal * 1.15 ? (dy < 0 ? "up" : "down") : (dx < 0 ? "left" : "right");
        var svg = avatar.tagName && avatar.tagName.toLowerCase() === "svg" ? avatar : avatar.querySelector("svg");
        var use = svg && svg.querySelector("use");
        var currentHref = use ? (use.getAttribute("href") || use.getAttribute("xlink:href") || "#pixel-avatar-bulut") : "";
        var baseHref = currentHref.replace(/-(back|side)$/, "");
        var targetHref = baseHref.indexOf("#pixel-avatar-") === 0
          ? (direction === "up" ? baseHref + "-back" : (direction === "down" ? baseHref : baseHref + "-side"))
          : currentHref;
        var viewBox = svg && svg.viewBox && svg.viewBox.baseVal;
        var width = viewBox && viewBox.width ? viewBox.width : 52;
        var targetTransform = !mirrorContainer && direction === "left" ? "translate(" + width + " 0) scale(-1 1)" : "";
        var mirrorMatches = mirrorContainer
          ? avatar.classList.contains("is-facing-left") === (direction === "left")
          : !use || (use.getAttribute("transform") || "") === targetTransform;
        if (avatar.dataset.facing === direction && (!use || (currentHref === targetHref && mirrorMatches))) return;
        if (use) {
          if (baseHref.indexOf("#pixel-avatar-") === 0) use.setAttribute("href", targetHref);
          if (mirrorContainer) use.removeAttribute("transform");
          else if (targetTransform) use.setAttribute("transform", targetTransform);
          else use.removeAttribute("transform");
        }
        if (mirrorContainer) avatar.classList.toggle("is-facing-left", direction === "left");
        avatar.dataset.facing = direction;
      }
