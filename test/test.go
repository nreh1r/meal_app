package main

import "fmt"

func main() {
	value := map[int64]string{1: "hi"}

	if val, ok := value[2]; ok {
		fmt.Printf("Value exists %s", val)
	} else {
		fmt.Println("Value does not exist")
	}
}
