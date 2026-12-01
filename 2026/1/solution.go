package main

import (
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"slices"
	"strconv"
	"strings"
)

func main() {
	_, filename, _, _ := runtime.Caller(0)
	dirname := filepath.Dir(filename)
	inputFilePath := filepath.Join(dirname, "input.txt")
	data, err := os.ReadFile(inputFilePath)
	if err != nil {
		panic(err)
	}
	puzzleInput := parseInput(strings.Split(string(data), "\n"))
	fmt.Println(part1(puzzleInput))
	fmt.Println(part2(puzzleInput))
}

func parseInput(data []string) []int {
	idCounts := make(map[int]int)
	for _, s := range data {
		n, _ := strconv.Atoi(s)
		idCounts[n]++
	}
	idsSorted := make([]int, 0, len(idCounts))
	for k := range idCounts {
		idsSorted = append(idsSorted, k)
	}
	slices.SortFunc(idsSorted, func(i, j int) int {
		return idCounts[j] - idCounts[i]
	})
	return idsSorted
}

func part1(puzzleInput []int) int {
	return puzzleInput[0] * puzzleInput[1] * puzzleInput[2]
}

func part2(puzzleInput []int) int {
	n := len(puzzleInput)
	return puzzleInput[n-1] * puzzleInput[n-2] * puzzleInput[n-3]
}
