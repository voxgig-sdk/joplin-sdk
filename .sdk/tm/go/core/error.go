package core

import "encoding/json"

type JoplinError struct {
	IsJoplinError bool
	Sdk                string
	Code               string
	Msg                string
	// Reachable for a debugger, invisible to a serialiser: the context holds
	// the live spec and options, and an error is what gets logged.
	Ctx    *Context `json:"-"`
	Result any
	Spec   any
	// The HTTP status, -1 when there was no response.
	Status int
	// The error the caller's own fetcher returned, raw; never serialised.
	Cause error `json:"-"`
}

func NewJoplinError(code string, msg string, ctx *Context) *JoplinError {
	return &JoplinError{
		IsJoplinError: true,
		Sdk:                "Joplin",
		Code:               code,
		Msg:                msg,
		Ctx:                ctx,
		Status:             -1,
	}
}

func (e *JoplinError) NotFound() bool {
	return 404 == e.Status
}

func (e *JoplinError) Error() string {
	return e.Msg
}

func (e *JoplinError) Unwrap() error {
	return e.Cause
}

// What makeError attached is already cleaned; the context is not part of
// the record.
func (e *JoplinError) Record() map[string]any {
	return map[string]any{
		"sdk":     e.Sdk,
		"code":    e.Code,
		"message": e.Msg,
		"status":  e.Status,
		"result":  e.Result,
		"spec":    e.Spec,
	}
}

func (e *JoplinError) MarshalJSON() ([]byte, error) {
	return json.Marshal(e.Record())
}
