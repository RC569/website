#!/bin/bash

DATAURL=https://raw.githubusercontent.com/RC569/backlog/main/backlog.md

makko .
curl -o ./web/backlog/data.md $DATAURL
