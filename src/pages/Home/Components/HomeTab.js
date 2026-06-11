import { Paper, Tabs, Tab, makeStyles, withStyles } from "@material-ui/core";
import MenuIcon from "@material-ui/icons/Menu";

const useStyles = makeStyles({
  root: {
    flexGrow: 1,
    paddingTop: "15px",
  },
});

const StyledTab = withStyles(() => ({
  root: {
    textTransform: "none",
    textTransform: "capitalize",
    "&:focus": {
      opacity: 1,
      color: "#000",
    },
  },
}))((props) => <Tab disableRipple {...props} />);

const StyledTabs = withStyles({
  indicator: {
    display: "flex",
    justifyContent: "center",
    backgroundColor: "transparent",
    height: "3px",
    "& > span": {
      maxWidth: 50,
      width: "100%",
      height: 10,
      backgroundColor: "#dc4d42",
    },
  },
})((props) => <Tabs {...props} TabIndicatorProps={{ children: <span /> }} />);

const HomeTab = ({ tabValue, setTabValue, tabNames, showMenuIcon }) => {
  const classes = useStyles();

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <div>
      <Paper className={classes.root}>
        {showMenuIcon && (
          <MenuIcon
            className="mx-4 info-handle"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasBottom"
            aria-controls="offcanvasBottom"
          />
        )}
        <StyledTabs value={tabValue} onChange={handleTabChange} centered>
          {tabNames?.map((tab, i) => (
            <StyledTab key={i} label={tab} />
          ))}
          {/* <StyledTab label='Popular Items' />
          <StyledTab label='Adult Caprisun' />
          <StyledTab label='Appetizers' /> */}
        </StyledTabs>
      </Paper>
    </div>
  );
};

export default HomeTab;
