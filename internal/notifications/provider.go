package notifications

import (
	"fmt"
	"net/http"
	"strings"
)

type Notification struct {
	Message string
}

type Provider interface {
	SendNotification(Notification) error
}

type NtfyProvider struct {
	Endpoint string
}

func (ntp *NtfyProvider) SendNotification(notification Notification) error {
	fmt.Println(notification.Message)
	req, err := http.NewRequest("POST", ntp.Endpoint, strings.NewReader(notification.Message))
	if err != nil {
		return err
	}

	req.Header.Set("Title", "Grocery List")
	req.Header.Set("Markdown", "yes")
	http.DefaultClient.Do(req)

	return nil
}
