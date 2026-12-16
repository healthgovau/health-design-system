#!/bin/sh

# Enable job control so the backgrounded npm job gets its own process group,
# letting us kill it and the Storybook child process it spawns together.
set -m

mode=${1:-run}

case "$mode" in
    run|reference) ;;
    *)
        echo "Unknown Playwright mode: $mode"
        exit 2
        ;;
esac

if [ "$#" -gt 0 ]; then
    shift
fi

run_playwright() {
    if [ "$mode" = "reference" ]; then
        docker compose -f playwright/compose.yml run --rm --user "$(id -u):$(id -g)" -e PLAYWRIGHT_USE_REFERENCE_URL=true playwright test --update-snapshots=all "$@"
    else
        docker compose -f playwright/compose.yml run --rm --user "$(id -u):$(id -g)" playwright test "$@"
    fi
}

if curl --head --silent --fail http://127.0.0.1:6006 2> /dev/null;
    then
       echo "Running Storybook instance detected. Continuing with tests..."
       run_playwright "$@"
    else
        echo "Running Storybook instance not detected."
        printf "Start it now? [y/N] "
        read answer
        if [ "$answer" = "y" ] || [ "$answer" = "Y" ]; then
            npm run storybook:run &
            storybook_pid=$!

            # poll until the server responds, or bail out after a timeout
            for i in $(seq 1 30); do
                if curl --head --silent --fail http://127.0.0.1:6006 2> /dev/null; then
                    break
                fi
                sleep 1
            done

            if ! curl --head --silent --fail http://127.0.0.1:6006 2> /dev/null; then
                echo "Storybook did not start in time. Aborting tests..."
                kill -- "-$storybook_pid" 2> /dev/null
                exit 1
            fi

            run_playwright "$@"
            test_status=$?

            kill -- "-$storybook_pid" 2> /dev/null
            exit $test_status
        else
            echo "You can start Storybook using \`npm run storybook:run\`."
            exit 1
        fi
fi